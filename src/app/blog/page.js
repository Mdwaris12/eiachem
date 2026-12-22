import { notFound } from "next/navigation";
import PostGrid from "@/components/blog/PostGrid";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Pagination from "@/components/ui/Pagination";
import { parsePageNumber } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import { getPosts } from "@/lib/wordpress";
import styles from "./page.module.css";

const POSTS_PER_PAGE = 9;
const DESCRIPTION =
  "Notes on grades, storage, safety and buying lab chemicals, written for people who work in labs.";

export async function generateMetadata({ searchParams }) {
  const pageNumber = parsePageNumber((await searchParams).page);

  return buildMetadata({
    title: pageNumber > 1 ? `Blog - Page ${pageNumber}` : "Blog",
    description: DESCRIPTION,
    path: pageNumber > 1 ? `/blog?page=${pageNumber}` : "/blog",
  });
}

export default async function BlogPage({ searchParams }) {
  const currentPage = parsePageNumber((await searchParams).page);
  const { posts, totalPages } = await getPosts({ page: currentPage, perPage: POSTS_PER_PAGE });

  if (currentPage > 1 && posts.length === 0) notFound();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Articles & guides"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section className={styles.section}>
        <Container>
          {posts.length > 0 ? (
            <>
              <PostGrid posts={posts} priorityCount={3} />
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                buildHref={(page) => (page > 1 ? `/blog?page=${page}` : "/blog")}
              />
            </>
          ) : (
            <div className={styles.empty}>
              <Icon name="flask" size={36} />
              <p>No articles yet. Check back soon.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}