"use client";

import { useEffect } from "react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { siteConfig } from "@/config/site";
import { toWhatsAppUrl } from "@/lib/contact";
import styles from "./error.module.css";

/**
 * Shown when a page fails to load, for example when WordPress is not
 * reachable for a moment. The header and footer stay visible.
 */
export default function Error({ error, reset }) {
  const [firstNumber] = siteConfig.whatsapp.numbers;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <span className={styles.icon} aria-hidden="true">
          <Icon name="flask" size={40} />
        </span>
        <h1 className={styles.title}>Something went wrong on our side</h1>
        <p className={styles.text}>
          This page could not load right now. Please try again in a moment. If you were about to
          send a quote request, you can also message us directly on WhatsApp.
        </p>

        <div className={styles.actions}>
          <Button onClick={() => reset()} size="lg">
            Try again
          </Button>
          {firstNumber ? (
            <Button href={toWhatsAppUrl(firstNumber.number, siteConfig.whatsapp.greeting)} size="lg" variant="outlineLight">
              <Icon name="chat" size={20} />
              WhatsApp us
            </Button>
          ) : null}
          <Button href="/" size="lg" variant="outlineLight">
            Home page
          </Button>
        </div>
      </Container>
    </section>
  );
}