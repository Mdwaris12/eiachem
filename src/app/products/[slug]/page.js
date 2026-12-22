import Link from "next/link";
import { notFound } from "next/navigation";
import Formula from "@/components/product/Formula";
import ProductGrid from "@/components/product/ProductGrid";
import ProductPurchasePanel from "@/components/product/ProductPurchasePanel";
import SafetyCard from "@/components/product/SafetyCard";
import SpecsTable from "@/components/product/SpecsTable";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Container from "@/components/ui/Container";
import Prose from "@/components/ui/Prose";
import { stripHtml } from "@/lib/format";
import {
  getProductBySlug,
  getProductsByIds,
  getProductSlugsForBuild,
  getProductVariations,
} from "@/lib/products";
import { productSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const revalidate = 3600;

function getProductTitle(product) {
  const { casNumber } = product.chemical;
  return casNumber ? `${product.name} (CAS ${casNumber})` : product.name;
}

function getProductDescription(product) {
  const summary = stripHtml(product.shortDescription || product.description);
  if (summary) return summary;

  const { casNumber, purity } = product.chemical;
  const details = [casNumber && `CAS ${casNumber}`, purity && `purity ${purity}`]
    .filter(Boolean)
    .join(", ");

  return `${product.name}${details ? ` (${details})` : ""}. Choose the grade and pack size and request a quote on WhatsApp.`;
}

export async function generateStaticParams() {
  const slugs = await getProductSlugsForBuild();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  const image = product.images[0];

  return buildMetadata({
    title: getProductTitle(product),
    description: getProductDescription(product),
    path: product.path,
    images: image ? [{ url: image.src, alt: image.alt || product.name }] : undefined,
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [variations, relatedProducts] = await Promise.all([
    getProductVariations(product),
    getProductsByIds(product.relatedIds.slice(0, 4)),
  ]);

  const category = product.categories[0];
  const brand = product.brands[0];
  const { chemical } = product;

  const breadcrumbs = [
    { label: "Products", href: "/products" },
    ...(category ? [{ label: category.name, href: `/category/${category.slug}` }] : []),
    { label: product.name },
  ];

  return (
    <>
      <JsonLd data={productSchema(product, variations)} />

      <section className={styles.top}>
        <Container>
          <Breadcrumbs items={breadcrumbs} tone="light" className={styles.breadcrumbs} />

          <ProductPurchasePanel product={product} variations={variations}>
            <header className={styles.header}>
              {brand ? (
                <Link href={`/brands/${brand.slug}`} className={styles.brand}>
                  {brand.name}
                </Link>
              ) : null}

              <h1 className={styles.title}>{product.name}</h1>

              {chemical.casNumber || chemical.formula || chemical.molecularWeight ? (
                <dl className={styles.identity}>
                  {chemical.casNumber ? (
                    <div>
                      <dt>CAS No.</dt>
                      <dd>{chemical.casNumber}</dd>
                    </div>
                  ) : null}
                  {chemical.formula ? (
                    <div>
                      <dt>Formula</dt>
                      <dd>
                        <Formula value={chemical.formula} />
                      </dd>
                    </div>
                  ) : null}
                  {chemical.molecularWeight ? (
                    <div>
                      <dt>Mol. Weight</dt>
                      <dd>{chemical.molecularWeight}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}

              <Prose html={product.shortDescription} className={styles.summary} />
            </header>
          </ProductPurchasePanel>
        </Container>
      </section>

      <section className={styles.details} aria-labelledby="description-heading">
        <Container className={styles.detailsGrid}>
          <div className={styles.descriptionColumn}>
            <h2 id="description-heading" className={styles.sectionTitle}>
              Product Description
            </h2>
            <SpecsTable product={product} />
            <Prose html={product.description} className={styles.description} />
          </div>

          <div className={styles.safetyColumn}>
            <SafetyCard chemical={chemical} />
          </div>
        </Container>
      </section>

      {relatedProducts.length > 0 ? (
        <section className={styles.related} aria-labelledby="related-heading">
          <Container>
            <h2 id="related-heading" className={styles.sectionTitle}>
              Related Products
            </h2>
            <ProductGrid products={relatedProducts} />
          </Container>
        </section>
      ) : null}
    </>
  );
}