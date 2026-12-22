import "server-only";
import { cache } from "react";
import { decodeEntities, stripHtml } from "./format";

/**
 * WordPress REST API client for blog posts and pages.
 * Posts and pages are public, so no API keys are needed.
 */

const WP_URL = (process.env.WP_URL || "").replace(/\/+$/, "");
const REVALIDATE_SECONDS = 3600;
const WORDS_PER_MINUTE = 200;

export function isWordPressConfigured() {
  return Boolean(WP_URL);
}

async function wpFetch(endpoint, { params = {}, tags = [] } = {}) {
  const url = new URL(`${WP_URL}/wp-json/wp/v2/${endpoint}`);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  });

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: REVALIDATE_SECONDS, tags: ["wordpress", ...tags] },
  });

  if (!response.ok) {
    // WordPress answers 400 when the requested page number is past the last page.
    if (response.status === 400) return { data: [], total: 0, totalPages: 0 };
    throw new Error(`WordPress request to "${endpoint}" failed with status ${response.status}.`);
  }

  return {
    data: await response.json(),
    total: Number(response.headers.get("x-wp-total") || 0),
    totalPages: Number(response.headers.get("x-wp-totalpages") || 0),
  };
}

function normalizePost(raw) {
  const media = raw._embedded?.["wp:featuredmedia"]?.[0];
  const terms = raw._embedded?.["wp:term"]?.[0] || [];
  const author = raw._embedded?.author?.[0];
  const content = raw.content?.rendered || "";
  const wordCount = stripHtml(content).split(" ").filter(Boolean).length;

  return {
    id: raw.id,
    slug: raw.slug,
    path: `/blog/${raw.slug}`,
    title: decodeEntities(raw.title?.rendered || ""),
    excerpt: stripHtml(raw.excerpt?.rendered || ""),
    content,
    date: raw.date_gmt ? `${raw.date_gmt}Z` : raw.date,
    modified: raw.modified_gmt ? `${raw.modified_gmt}Z` : raw.modified,
    readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
    author: author?.name || "",
    categories: terms
      .filter((term) => term.taxonomy === "category" && term.slug !== "uncategorized")
      .map((term) => decodeEntities(term.name)),
    image: media?.source_url
      ? {
          src: media.source_url,
          alt: decodeEntities(media.alt_text || ""),
          width: media.media_details?.width || 1200,
          height: media.media_details?.height || 630,
        }
      : null,
  };
}

export async function getPosts({ page = 1, perPage = 9 } = {}) {
  if (!isWordPressConfigured()) return { posts: [], total: 0, totalPages: 0 };

  const { data, total, totalPages } = await wpFetch("posts", {
    params: { _embed: "author,wp:featuredmedia,wp:term", page, per_page: perPage, status: "publish" },
    tags: ["posts"],
  });

  return { posts: data.map(normalizePost), total, totalPages };
}

export const getPostBySlug = cache(async (slug) => {
  if (!isWordPressConfigured()) return null;

  const { data } = await wpFetch("posts", {
    params: { _embed: "author,wp:featuredmedia,wp:term", slug, status: "publish" },
    tags: ["posts", `post-${slug}`],
  });

  return data.length > 0 ? normalizePost(data[0]) : null;
});

export async function getRecentPostSlugs(limit = 50) {
  if (!isWordPressConfigured()) return [];

  const { data } = await wpFetch("posts", {
    params: { per_page: Math.min(limit, 100), status: "publish", _fields: "slug" },
    tags: ["posts"],
  });

  return data.map((post) => post.slug);
}

/**
 * Returns a WordPress page by slug, or null. Used so legal pages can be
 * edited in WordPress, with a built-in fallback when no page exists.
 */
export const getWordPressPage = cache(async (slug) => {
  if (!isWordPressConfigured()) return null;

  try {
    const { data } = await wpFetch("pages", {
      params: { slug, status: "publish", _fields: "id,slug,title,content,modified_gmt" },
      tags: ["pages", `page-${slug}`],
    });

    if (data.length === 0) return null;

    return {
      title: decodeEntities(data[0].title?.rendered || ""),
      content: data[0].content?.rendered || "",
      modified: data[0].modified_gmt ? `${data[0].modified_gmt}Z` : null,
    };
  } catch (error) {
    console.error(`Could not load WordPress page "${slug}": ${error.message}`);
    return null;
  }
});

/**
 * Every published post slug with its last modified date, for the sitemap.
 */
export async function getPostsForSitemap() {
  if (!isWordPressConfigured()) return [];

  const posts = [];
  let page = 1;
  let totalPages = 1;

  do {
    const result = await wpFetch("posts", {
      params: { per_page: 100, page, status: "publish", _fields: "slug,modified_gmt" },
      tags: ["posts"],
    });
    posts.push(...result.data);
    totalPages = result.totalPages;
    page += 1;
  } while (page <= totalPages);

  return posts.map((post) => ({
    path: `/blog/${post.slug}`,
    lastModified: post.modified_gmt ? `${post.modified_gmt}Z` : undefined,
  }));
}