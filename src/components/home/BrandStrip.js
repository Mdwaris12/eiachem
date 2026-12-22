import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Marquee from "@/components/ui/Marquee";
import { homeConfig } from "@/config/home";
import styles from "./BrandStrip.module.css";

/**
 * Running strip of brand logos (or names when a brand has no logo).
 * Brands come from WooCommerce > Products > Brands.
 */
export default function BrandStrip({ brands }) {
  if (brands.length === 0) return null;

  const items = brands.map((brand) => (
    <Link key={brand.id} href={brand.path} className={styles.brand} title={brand.name}>
      {brand.image ? (
        <Image
          src={brand.image.src}
          alt={brand.name}
          width={140}
          height={56}
          className={styles.logo}
        />
      ) : (
        <span className={styles.name}>{brand.name}</span>
      )}
    </Link>
  ));

  return (
    <section className={styles.strip} aria-label={homeConfig.brands.eyebrow}>
      <Container className={styles.inner}>
        <p className={styles.label}>{homeConfig.brands.eyebrow}</p>
        <Marquee items={items} duration={Math.max(brands.length * 5, 30)} label="Brand logos" className={styles.marquee} />
      </Container>
    </section>
  );
}
