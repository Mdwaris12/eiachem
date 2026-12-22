import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { qualityPage } from "@/config/pages";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = buildMetadata({
  title: qualityPage.title,
  description: qualityPage.intro,
  path: "/quality-certifications",
});

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow={qualityPage.eyebrow}
        title={qualityPage.title}
        description={qualityPage.intro}
        breadcrumbs={[{ label: qualityPage.title }]}
      />

      <section className={styles.section}>
        <Container className={styles.grid}>
          <div>
            <SectionHeading eyebrow="Our commitment" title="How we protect quality" />
            <ul className={styles.commitments}>
              {qualityPage.commitments.map((item) => (
                <li key={item}>
                  <Icon name="checkCircle" size={22} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeading eyebrow="Certifications" title="Registrations & certificates" />
            <ul className={styles.certificates}>
              {qualityPage.certificates.map((certificate, index) => (
                <Reveal as="li" key={certificate.name} delay={index * 80} className={styles.certificate}>
                  <span className={styles.seal} aria-hidden="true">
                    <Icon name="receipt" size={26} />
                  </span>
                  <div className={styles.certificateText}>
                    <h3>{certificate.name}</h3>
                    <p className={styles.issuer}>{certificate.issuer}</p>
                    <p>{certificate.description}</p>
                    {certificate.file ? (
                      <a href={certificate.file} target="_blank" rel="noopener noreferrer">
                        View certificate
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}