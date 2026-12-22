import Breadcrumbs from "./Breadcrumbs";
import Container from "./Container";
import styles from "./PageHero.module.css";

/**
 * Dark page header used on inner pages (listing, category, brand, content).
 */
export default function PageHero({ eyebrow, title, description, breadcrumbs, children }) {
  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}

        <div className={styles.content}>
          {eyebrow ? <span className={styles.eyebrow}>{eyebrow}</span> : null}
          <h1 className={styles.title}>{title}</h1>
          {description ? <p className={styles.description}>{description}</p> : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
