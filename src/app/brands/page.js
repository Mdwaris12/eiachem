import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { getBrands } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const revalidate = 3600;

const DESCRIPTION =
  "Chemicals from the manufacturers we deal with. Pick a brand to see its products.";

export const metadata = buildMetadata({ title: "Brands", description: DESCRIPTION, path: "/brands" });

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <>
      <PageHero
        eyebrow="Brands"
        title="Brands we deal in"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "Brands" }]}
      />

      <section className={styles.section}>
        <Container>
          {brands.length > 0 ? (
            <ul className={styles.grid}>
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link href={brand.path} className={styles.card}>
                    <span className={styles.logo}>
                      {brand.image ? (
                        <Image src={brand.image.src} alt="" width={160} height={64} className={styles.image} />
                      ) : (
                        <span className={styles.initial} aria-hidden="true">
                          {brand.name.charAt(0)}
                        </span>
                      )}
                    </span>
                    <span className={styles.name}>{brand.name}</span>
                    <span className={styles.count}>
                      {brand.count} {brand.count === 1 ? "product" : "products"}
                      <Icon name="arrowRight" size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.empty}>Brands will appear here soon.</p>
          )}
        </Container>
      </section>
    </>
  );
}