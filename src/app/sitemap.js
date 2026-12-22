import { industries } from "@/config/industries";
import { getBrands, getCategories, getProductsForSitemap } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";
import { getPostsForSitemap } from "@/lib/wordpress";

// Rebuilt every hour, or sooner when WordPress sends a revalidation request.
export const revalidate = 3600;

const STATIC_PAGES = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/products", priority: 0.9, changeFrequency: "daily" },
  { path: "/brands", priority: 0.7, changeFrequency: "weekly" },
  { path: "/industries", priority: 0.6, changeFrequency: "monthly" },
  { path: "/sds-library", priority: 0.6, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.5, changeFrequency: "monthly" },
  { path: "/quality-certifications", priority: 0.5, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.5, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
];

/**
 * sitemap.xml with every indexable page. Search, quote and API routes are
 * left out on purpose because they should not appear in Google.
 */
export default async function sitemap() {
  const [categories, brands, products, posts] = await Promise.all([
    getCategories(),
    getBrands(),
    getProductsForSitemap(),
    getPostsForSitemap(),
  ]);

  const entry = ({ path, lastModified, priority, changeFrequency }) => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
    ...(changeFrequency ? { changeFrequency } : {}),
    ...(priority ? { priority } : {}),
  });

  return [
    ...STATIC_PAGES.map(entry),
    ...categories.map((category) => entry({ path: category.path, priority: 0.8, changeFrequency: "weekly" })),
    ...brands.map((brand) => entry({ path: brand.path, priority: 0.6, changeFrequency: "weekly" })),
    ...industries.map((industry) =>
      entry({ path: `/industries/${industry.slug}`, priority: 0.5, changeFrequency: "monthly" })
    ),
    ...products.map((product) => entry({ ...product, priority: 0.8, changeFrequency: "weekly" })),
    ...posts.map((post) => entry({ ...post, priority: 0.5, changeFrequency: "monthly" })),
  ];
}