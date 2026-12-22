import Link from "next/link";
import SdsTable from "@/components/sds/SdsTable";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { getProductDocuments } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const revalidate = 3600;

const DESCRIPTION =
  "Safety data sheets (SDS / MSDS) and certificates of analysis for products in our catalog. Filter by name, CAS number or brand.";

export const metadata = buildMetadata({ title: "SDS Library", description: DESCRIPTION, path: "/sds-library" });

export default async function SdsLibraryPage() {
  const documents = await getProductDocuments();

  return (
    <>
      <PageHero
        eyebrow="Safety"
        title="SDS Library"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "SDS Library" }]}
      />

      <section className={styles.section}>
        <Container>
          {documents.length > 0 ? (
            <SdsTable documents={documents} />
          ) : (
            <div className={styles.empty}>
              <Icon name="receipt" size={36} />
              <p>Documents will show up here as they are added to products.</p>
            </div>
          )}

          <p className={styles.note}>
            Can&rsquo;t find the document you need?{" "}
            <Link href="/contact">Send us the product name or CAS number</Link> and we will share it.
          </p>
        </Container>
      </section>
    </>
  );
}