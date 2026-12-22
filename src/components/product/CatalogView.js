import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import Pagination from "@/components/ui/Pagination";
import { buildCatalogHref } from "@/lib/catalog-url";
import CatalogFilters from "./CatalogFilters";
import CategoryNav from "./CategoryNav";
import ProductGrid from "./ProductGrid";
import SortSelect from "./SortSelect";
import styles from "./CatalogView.module.css";

/**
 * Shared layout for product listing pages (all products and categories).
 */
export default function CatalogView({
  title,
  eyebrow,
  description,
  breadcrumbs,
  basePath,
  categories,
  activeCategorySlug,
  products,
  total,
  currentPage,
  totalPages,
  sort,
  brands = [],
  grades = [],
  activeBrand = "",
  activeGrade = "",
}) {
  const filters = { sort, brand: activeBrand, grade: activeGrade };
  const buildPageHref = (page) => buildCatalogHref(basePath, { ...filters, page });

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} breadcrumbs={breadcrumbs} />

      <section className={styles.catalog}>
        <Container className={styles.layout}>
          <aside className={styles.sidebar}>
            <CategoryNav categories={categories} activeSlug={activeCategorySlug} />
          </aside>

          <div className={styles.main}>
            <div className={styles.toolbar}>
              <p className={styles.count}>
                <span className={styles.countNumber}>{total}</span>{" "}
                {total === 1 ? "product" : "products"}
              </p>
              <div className={styles.controls}>
                <CatalogFilters basePath={basePath} brands={brands} grades={grades} filters={filters} />
                <SortSelect basePath={basePath} value={sort} filters={filters} />
              </div>
            </div>

            {products.length > 0 ? (
              <>
                <ProductGrid products={products} priorityCount={4} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  buildHref={buildPageHref}
                />
              </>
            ) : (
              <div className={styles.empty}>
                <Icon name="flask" size={40} />
                <h2>{activeBrand || activeGrade ? "No products match these filters" : "No products found"}</h2>
                <p>Nothing here yet. Products are being added, so check back soon, or ask us for a quote directly.</p>
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}