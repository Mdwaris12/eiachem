import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { homeConfig } from "@/config/home";
import { siteConfig } from "@/config/site";
import { toWhatsAppUrl } from "@/lib/contact";
import styles from "./CtaSection.module.css";

export default function CtaSection() {
  const { cta } = homeConfig;
  const [firstNumber] = siteConfig.whatsapp.numbers;

  return (
    <section className={styles.section}>
      <Container>
        <Reveal className={styles.card}>
          <div className={styles.text}>
            <h2 className={styles.title}>{cta.title}</h2>
            <p className={styles.description}>{cta.text}</p>
          </div>

          <div className={styles.actions}>
            {firstNumber ? (
              <Button href={toWhatsAppUrl(firstNumber.number, siteConfig.whatsapp.greeting)} size="lg">
                <Icon name="chat" size={20} />
                {cta.whatsAppLabel}
              </Button>
            ) : null}
            <Button href="/contact" size="lg" variant="outlineLight">
              {cta.contactLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
