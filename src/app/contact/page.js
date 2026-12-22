import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { contactPage } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { formatAddress, toMailHref, toTelHref, toWhatsAppUrl } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: contactPage.intro,
  path: "/contact",
});

export default function ContactPage() {
  const { contact, whatsapp } = siteConfig;
  const address = formatAddress(contact.address);

  const cards = [
    {
      icon: "phone",
      title: "Call us",
      lines: contact.phones.map((phone) => ({
        label: phone.label,
        text: phone.number,
        href: toTelHref(phone.number),
      })),
    },
    {
      icon: "chat",
      title: "WhatsApp",
      lines: whatsapp.numbers.map((item) => ({
        label: item.label,
        text: `+${item.number}`,
        href: toWhatsAppUrl(item.number, whatsapp.greeting),
        external: true,
      })),
    },
    {
      icon: "mail",
      title: "Email",
      lines: contact.emails.map((email) => ({
        label: email.label,
        text: email.address,
        href: toMailHref(email.address),
      })),
    },
    {
      icon: "clock",
      title: "Business hours",
      lines: [{ text: contact.hoursText }],
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        description={contactPage.intro}
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className={styles.section}>
        <Container className={styles.grid}>
          <div className={styles.info}>
            <ul className={styles.cards}>
              {cards.map((card) => (
                <li key={card.title} className={styles.card}>
                  <span className={styles.cardIcon}>
                    <Icon name={card.icon} size={22} />
                  </span>
                  <div>
                    <h2 className={styles.cardTitle}>{card.title}</h2>
                    <ul className={styles.lines}>
                      {card.lines.map((line, index) => (
                        <li key={index}>
                          {line.label ? <span className={styles.lineLabel}>{line.label}</span> : null}
                          {line.href ? (
                            <a
                              href={line.href}
                              target={line.external ? "_blank" : undefined}
                              rel={line.external ? "noopener noreferrer" : undefined}
                            >
                              {line.text}
                            </a>
                          ) : (
                            <span>{line.text}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>

            <div className={styles.addressCard}>
              <span className={styles.cardIcon}>
                <Icon name="mapPin" size={22} />
              </span>
              <div>
                <h2 className={styles.cardTitle}>Visit us</h2>
                <address className={styles.address}>{address}</address>
                {contact.mapLink ? (
                  <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className={styles.directions}>
                    Get directions
                    <Icon name="arrowRight" size={16} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <ContactForm />
        </Container>

        {contact.mapEmbedUrl ? (
          <Container>
            <iframe
              src={contact.mapEmbedUrl}
              title={`${siteConfig.name} location on Google Maps`}
              className={styles.map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Container>
        ) : null}
      </section>
    </>
  );
}