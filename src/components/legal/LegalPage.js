import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import Prose from "@/components/ui/Prose";
import { legalConfig } from "@/config/pages";
import { formatPostDate } from "@/lib/dates";
import { getWordPressPage } from "@/lib/wordpress";
import styles from "./LegalPage.module.css";

/**
 * Layout for legal pages.
 * If a published WordPress page with the same slug exists, its content is
 * shown, so the text can be edited in WordPress. Otherwise the built-in
 * template passed as children is used.
 */
export default async function LegalPage({ slug, title, description, children }) {
  const wordpressPage = await getWordPressPage(slug);
  const lastUpdated = wordpressPage?.modified
    ? formatPostDate(wordpressPage.modified)
    : legalConfig.lastUpdated;

  return (
    <>
      <PageHero title={title} description={description} breadcrumbs={[{ label: title }]} />

      <section className={styles.section}>
        <Container className={styles.inner}>
          <p className={styles.updated}>Last updated: {lastUpdated}</p>
          {wordpressPage ? (
            <Prose html={wordpressPage.content} />
          ) : (
            <Prose>{children}</Prose>
          )}
        </Container>
      </section>
    </>
  );
}