import QuotePageView from "@/components/quote/QuotePageView";
import Container from "@/components/ui/Container";
import PageHero from "@/components/ui/PageHero";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

// The quote list is personal to each visitor, so search engines should not index it.
export const metadata = buildMetadata({
  title: "Quote List",
  description:
    "Check the chemicals in your quote list and send them to us in one WhatsApp message.",
  path: "/quote",
  noIndex: true,
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="Your Quote List"
        description="Change grades, pack sizes or quantities, then send the whole list in one WhatsApp message."
        breadcrumbs={[{ label: "Quote List" }]}
      />
      <section className={styles.section}>
        <Container>
          <QuotePageView />
        </Container>
      </section>
    </>
  );
}
