import Link from "next/link";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { industries } from "@/config/industries";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

const DESCRIPTION =
  "Pharma units, colleges, research labs, hospitals and testing labs all buy chemicals a little differently. Here is what each of them usually needs.";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description: DESCRIPTION,
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries we serve"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className={styles.section}>
        <Container>
          <ul className={styles.grid}>
            {industries.map((industry, index) => (
              <Reveal as="li" key={industry.slug} delay={(index % 4) * 70}>
                <Link href={`/industries/${industry.slug}`} className={styles.card}>
                  <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                  <h2 className={styles.name}>{industry.name}</h2>
                  <p className={styles.summary}>{industry.summary}</p>
                  <span className={styles.more}>
                    Learn more
                    <Icon name="arrowRight" size={16} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}