import PostGrid from "@/components/blog/PostGrid";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./LatestPosts.module.css";

/**
 * Latest blog articles on the home page. Hidden when there are no posts.
 */
export default function LatestPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="latest-posts-title">
      <Container>
        <SectionHeading
          eyebrow="From the blog"
          title={<span id="latest-posts-title">Latest articles</span>}
          action={{ label: "View all articles", href: "/blog" }}
        />
        <PostGrid posts={posts} />
      </Container>
    </section>
  );
}