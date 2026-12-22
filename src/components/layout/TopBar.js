import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import { toMailHref, toTelHref } from "@/lib/contact";
import styles from "./TopBar.module.css";

export default function TopBar() {
  const [primaryPhone] = siteConfig.contact.phones;
  const [primaryEmail] = siteConfig.contact.emails;

  return (
    <div className={styles.topBar}>
      <Container className={styles.inner}>
        <p className={styles.message}>
          <span className={styles.dot} aria-hidden="true" />
          {siteConfig.topBarMessage}
        </p>

        <ul className={styles.contacts}>
          {primaryPhone ? (
            <li>
              <a href={toTelHref(primaryPhone.number)} className={styles.link}>
                <Icon name="phone" size={14} />
                {primaryPhone.number}
              </a>
            </li>
          ) : null}

          {primaryEmail ? (
            <li>
              <a href={toMailHref(primaryEmail.address)} className={styles.link}>
                <Icon name="mail" size={14} />
                {primaryEmail.address}
              </a>
            </li>
          ) : null}

          <li className={styles.hours}>
            <Icon name="clock" size={14} />
            {siteConfig.contact.hoursText}
          </li>
        </ul>
      </Container>
    </div>
  );
}
