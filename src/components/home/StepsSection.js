import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeConfig } from "@/config/home";
import styles from "./StepsSection.module.css";

export default function StepsSection() {
  const { steps } = homeConfig;

  return (
    <section className={styles.section} aria-labelledby="steps-title">
      <Container>
        <SectionHeading
          eyebrow={steps.eyebrow}
          title={<span id="steps-title">{steps.title}</span>}
          align="center"
        />

        <ol className={styles.steps}>
          {steps.items.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 120} className={styles.step}>
              <span className={styles.number} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
