import Link from "next/link";
import ProductGrid from "@/components/product/ProductGrid";
import GetQuoteButton from "@/components/quote/GetQuoteButton";
import SearchBox from "@/components/search/SearchBox";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { catalogConfig } from "@/config/catalog";
import { getProductsByIds } from "@/lib/products";
import { searchCatalog } from "@/lib/search";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

const MAX_QUERY_LENGTH = 100;

function readQuery(searchParams) {
  const value = Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q;
  return String(value || "").trim().slice(0, MAX_QUERY_LENGTH);
}

/**
 * Quote item for a chemical that is not in the catalog, so visitors can
 * still ask for it on WhatsApp.
 */
function createUnlistedItem(query) {
  return {
    productId: `unlisted-${query.toLowerCase()}`,
    variationId: null,
    name: `${query} (not listed on website)`,
    path: `/search?q=${encodeURIComponent(query)}`,
    sku: "",
    casNumber: "",
    formula: "",
    image: null,
    price: null,
    priceRange: null,
    attributeOptions: [],
    selected: {},
  };
}

// Search result pages are not indexed: they would be thin, duplicate content.
export async function generateMetadata({ searchParams }) {
  const query = readQuery(await searchParams);

  return buildMetadata({
    title: query ? `Search results for "${query}"` : "Search",
    description: "Search chemicals by name, CAS number, product number or molecular formula.",
    path: "/search",
    noIndex: true,
  });
}

export default async function SearchPage({ searchParams }) {
  const query = readQuery(await searchParams);
  const hasQuery = query.length >= 2;

  const results = hasQuery ? await searchCatalog(query, catalogConfig.searchResultLimit) : [];
  const products =
    results.length > 0 ? await getProductsByIds(results.map((result) => result.entry.id)) : [];

  return (
    <>
      <PageHero
        eyebrow="Search"
        title={hasQuery ? `Results for “${query}”` : "Search the catalog"}
        description={
          hasQuery
            ? `${products.length} ${products.length === 1 ? "product" : "products"} found`
            : "Find chemicals by name, CAS number, product number or molecular formula."
        }
        breadcrumbs={[{ label: "Search" }]}
      >
        <div className={styles.searchBox}>
          <SearchBox key={query} defaultValue={query} size="lg" tone="dark" showExamples={!hasQuery} />
        </div>
      </PageHero>

      <section className={styles.section}>
        <Container>
          {products.length > 0 ? (
            <ProductGrid products={products} priorityCount={4} />
          ) : hasQuery ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>
                <Icon name="search" size={36} />
              </span>
              <h2 className={styles.emptyTitle}>No products found for &ldquo;{query}&rdquo;</h2>
              <p className={styles.emptyText}>
                Check the spelling, or try the CAS number or formula instead. If it still does not
                show up, ask us. We can often arrange chemicals that are not listed yet.
              </p>
              <div className={styles.emptyActions}>
                <GetQuoteButton
                  item={createUnlistedItem(query)}
                  label="Ask for this chemical on WhatsApp"
                  size="md"
                />
                <Link href="/products" className={styles.browseLink}>
                  Browse all chemicals
                </Link>
              </div>
            </div>
          ) : (
            <p className={styles.hint}>Type at least two characters to search.</p>
          )}
        </Container>
      </section>
    </>
  );
}