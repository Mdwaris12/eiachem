import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { footerNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { formatAddress, toMailHref, toTelHref, toWhatsAppUrl } from "@/lib/contact";
import styles from "./Footer.module.css";

const SOCIAL_LABELS = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  x: "X",
};

export default function Footer() {
  const { contact, whatsapp, business, social, developer } = siteConfig;
  const currentYear = new Date().getFullYear();
  const socialLinks = Object.entries(social).filter(([, url]) => Boolean(url));

  return (
    <footer className={styles.footer}>
      <div className={styles.glow} aria-hidden="true" />

      <Container className={styles.grid}>
        <div className={styles.brandColumn}>
          <Link href="/" className={styles.brand} aria-label={`${siteConfig.name} home`}>
            <span className={styles.logoBadge}>
              <Image src={siteConfig.logo} alt="" width={48} height={48} />
            </span>
            <span className={styles.brandName}>{siteConfig.name}</span>
          </Link>

          <p className={styles.about}>{siteConfig.footerAbout}</p>

          <Button href="/quote" size="sm">
            Request a Quote
            <Icon name="arrowRight" size={16} />
          </Button>

          {socialLinks.length > 0 ? (
            <ul className={styles.social}>
              {socialLinks.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {SOCIAL_LABELS[key] || key}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {footerNavigation.map((group) => (
          <nav key={group.title} aria-label={group.title} className={styles.linkColumn}>
            <h2 className={styles.heading}>{group.title}</h2>
            <ul className={styles.links}>
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={styles.contactColumn}>
          <h2 className={styles.heading}>Get in Touch</h2>

          <address className={styles.contactList}>
            <p className={styles.contactItem}>
              <Icon name="mapPin" size={18} />
              <span>{formatAddress(contact.address)}</span>
            </p>

            {contact.phones.map((phone, index) => (
              <a
                key={`phone-${index}`}
                href={toTelHref(phone.number)}
                className={styles.contactItem}
              >
                <Icon name="phone" size={18} />
                <span>
                  <span className={styles.contactLabel}>{phone.label}</span>
                  {phone.number}
                </span>
              </a>
            ))}

            {contact.emails.map((email, index) => (
              <a
                key={`email-${index}`}
                href={toMailHref(email.address)}
                className={styles.contactItem}
              >
                <Icon name="mail" size={18} />
                <span>
                  <span className={styles.contactLabel}>{email.label}</span>
                  {email.address}
                </span>
              </a>
            ))}

            {whatsapp.numbers.map((item) => (
              <a
                key={item.id}
                href={toWhatsAppUrl(item.number, whatsapp.greeting)}
                className={styles.contactItem}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="chat" size={18} />
                <span>
                  <span className={styles.contactLabel}>WhatsApp: {item.label}</span>
                  +{item.number}
                </span>
              </a>
            ))}

            <p className={styles.contactItem}>
              <Icon name="clock" size={18} />
              <span>{contact.hoursText}</span>
            </p>
          </address>
        </div>
      </Container>

      <div className={styles.bottom}>
        <Container className={styles.bottomInner}>
          <p>
            &copy; {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>
            GSTIN: <span className="mono">{business.gstin}</span>
          </p>
          {developer?.name ? (
            <p className={styles.credit}>
              Developed by{" "}
              {developer.url ? (
                <a href={developer.url} target="_blank" rel="noopener noreferrer">
                  {developer.name}
                </a>
              ) : (
                developer.name
              )}
            </p>
          ) : null}
        </Container>
      </div>
    </footer>
  );
}