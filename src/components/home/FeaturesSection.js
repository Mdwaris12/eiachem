import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeConfig } from "@/config/home";
import styles from "./FeaturesSection.module.css";

export default function FeaturesSection() {
  const { features } = homeConfig;

  return (
    <section className={styles.section} aria-labelledby="features-title">
      <Container>
        <SectionHeading
          eyebrow={features.eyebrow}
          title={<span id="features-title">{features.title}</span>}
          align="center"
        />

        <ul className={styles.grid}>
          {features.items.map((feature, index) => (
            <Reveal as="li" key={feature.title} delay={index * 90} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <Icon name={feature.icon} size={26} />
              </span>
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.text}>{feature.text}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
