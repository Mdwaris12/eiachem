import SearchBox from "@/components/search/SearchBox";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import styles from "./not-found.module.css";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.element} aria-hidden="true">
          <span className={styles.number}>404</span>
          <span className={styles.symbol}>Nf</span>
          <span className={styles.name}>Not Found</span>
        </div>

        <h1 className={styles.title}>This page could not be found</h1>
        <p className={styles.text}>
          This link does not lead anywhere. The page may have moved, so try searching for the
          product instead.
        </p>

        <div className={styles.search}>
          <SearchBox size="lg" tone="dark" />
        </div>

        <div className={styles.actions}>
          <Button href="/" variant="outlineLight">
            Go to home page
          </Button>
          <Button href="/products">
            Browse Chemicals
            <Icon name="arrowRight" size={18} />
          </Button>
        </div>
      </Container>
    </section>
  );
}