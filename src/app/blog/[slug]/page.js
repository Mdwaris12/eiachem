import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostGrid from "@/components/blog/PostGrid";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Prose from "@/components/ui/Prose";
import { siteConfig } from "@/config/site";
import { formatPostDate } from "@/lib/dates";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { getPostBySlug, getPosts, getRecentPostSlugs } from "@/lib/wordpress";
import styles from "./page.module.css";

export const revalidate = 3600;

function articleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.modified,
    mainEntityOfPage: absoluteUrl(post.path),
    ...(post.image ? { image: [post.image.src] } : {}),
    author: post.author
      ? { "@type": "Person", name: post.author }
      : { "@type": "Organization", name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logo) },
    },
  };
}

export async function generateStaticParams() {
  const slugs = await getRecentPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: post.path,
    type: "article",
    images: post.image ? [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt || post.title }] : undefined,
  });
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const { posts: recent } = await getPosts({ perPage: 4 });
  const morePosts = recent.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <>
      <JsonLd data={articleSchema(post)} />

      <article>
        <header className={styles.header}>
          <Container className={styles.headerInner}>
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
            {post.categories[0] ? <p className={styles.category}>{post.categories[0]}</p> : null}
            <h1 className={styles.title}>{post.title}</h1>
            <p className={styles.meta}>
              {post.author ? <span>By {post.author}</span> : null}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span>{post.readingMinutes} min read</span>
            </p>
          </Container>
        </header>

        <Container className={styles.body}>
          {post.image ? (
            <Image
              src={post.image.src}
              alt={post.image.alt || ""}
              width={post.image.width}
              height={post.image.height}
              sizes="(max-width: 900px) 100vw, 860px"
              className={styles.image}
              priority
            />
          ) : null}

          <Prose html={post.content} className={styles.content} />

          <aside className={styles.cta}>
            <div>
              <p className={styles.ctaTitle}>Looking for chemicals?</p>
              <p className={styles.ctaText}>Search the catalog and send us your list on WhatsApp.</p>
            </div>
            <Button href="/products">
              Browse Chemicals
              <Icon name="arrowRight" size={18} />
            </Button>
          </aside>

          <Link href="/blog" className={styles.back}>
            <Icon name="arrowLeft" size={18} />
            Back to all articles
          </Link>
        </Container>
      </article>

      {morePosts.length > 0 ? (
        <section className={styles.more} aria-labelledby="more-posts">
          <Container>
            <h2 id="more-posts" className={styles.moreTitle}>
              More articles
            </h2>
            <PostGrid posts={morePosts} />
          </Container>
        </section>
      ) : null}
    </>
  );
}