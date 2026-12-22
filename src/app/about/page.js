import CtaSection from "@/components/home/CtaSection";
import HeroPoster from "@/components/three/HeroPoster";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Prose from "@/components/ui/Prose";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { aboutPage } from "@/config/pages";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = buildMetadata({
  title: "About Us",
  description: aboutPage.intro,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        description={aboutPage.intro}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className={styles.story}>
        <Container className={styles.storyGrid}>
          <Prose className={styles.storyText}>
            {aboutPage.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Prose>
          <div className={styles.visual} aria-hidden="true">
            <HeroPoster className={styles.molecule} />
          </div>
        </Container>
      </section>

      <section className={styles.values} aria-labelledby="values-title">
        <Container>
          <SectionHeading
            eyebrow="What we stand for"
            title={<span id="values-title">Our values</span>}
            align="center"
          />
          <ul className={styles.valueGrid}>
            {aboutPage.values.map((value, index) => (
              <Reveal as="li" key={value.title} delay={index * 90} className={styles.valueCard}>
                <span className={styles.valueIcon}>
                  <Icon name={value.icon} size={24} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}