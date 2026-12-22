import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Marquee from "@/components/ui/Marquee";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeConfig } from "@/config/home";
import { industries, institutions } from "@/config/industries";
import styles from "./ServedSection.module.css";

/**
 * Two running strips: institutions and companies served, and industries.
 * Both lists are edited in src/config/industries.js.
 */
export default function ServedSection() {
  const institutionItems = institutions.map((institution) => (
    <span key={institution.name} className={styles.institution}>
      {institution.logo ? (
        <Image
          src={institution.logo}
          alt={institution.name}
          width={140}
          height={48}
          className={styles.institutionLogo}
        />
      ) : (
        <>
          <span className={styles.badge} aria-hidden="true">
            {institution.name.charAt(0)}
          </span>
          {institution.name}
        </>
      )}
    </span>
  ));

  const industryItems = industries.map((industry) => (
    <Link key={industry.slug} href={`/industries/${industry.slug}`} className={styles.industry}>
      <span className={styles.dot} aria-hidden="true" />
      {industry.name}
    </Link>
  ));

  return (
    <section className={styles.section} aria-labelledby="served-title">
      <Container>
        <SectionHeading
          eyebrow={homeConfig.served.eyebrow}
          title={<span id="served-title">{homeConfig.served.title}</span>}
          align="center"
          tone="dark"
        />
      </Container>

      <div className={styles.rows}>
        <Marquee items={institutionItems} duration={45} label="Institutions and companies we serve" />
        <Marquee items={industryItems} duration={38} reverse label="Industries we serve" />
      </div>
    </section>
  );
}
