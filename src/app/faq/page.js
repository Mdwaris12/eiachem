import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { faqs } from "@/config/pages";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

const DESCRIPTION =
  "The questions we get asked most, about quotes, grades, documents, delivery and payment.";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: DESCRIPTION,
  path: "/faq",
});

function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema()} />

      <PageHero
        eyebrow="FAQ"
        title="Questions we often get"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "FAQ" }]}
      />

      <section className={styles.section}>
        <Container className={styles.inner}>
          <div className={styles.list}>
            {faqs.map((faq, index) => (
              <details key={faq.question} className={styles.item} open={index === 0}>
                <summary className={styles.question}>
                  <span>{faq.question}</span>
                  <span className={styles.toggle} aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </summary>
                <p className={styles.answer}>{faq.answer}</p>
              </details>
            ))}
          </div>

          <p className={styles.more}>
            Didn&rsquo;t find your answer? <Link href="/contact">Ask us directly</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}