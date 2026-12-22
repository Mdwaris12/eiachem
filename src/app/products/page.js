import { notFound } from "next/navigation";
import CatalogView from "@/components/product/CatalogView";
import {
  getCategories,
  getProducts,
  getSortOption,
  parsePageNumber,
  resolveCatalogFilters,
} from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

const BASE_PATH = "/products";
const TITLE = "All Chemicals";
const DESCRIPTION =
  "Every chemical we supply, sorted by category. Each product lists its CAS number, grades and pack sizes. Add what you need and send one quote request.";

export async function generateMetadata({ searchParams }) {
  const { page } = await searchParams;
  const pageNumber = parsePageNumber(page);

  // Sort and filters are view options, so those URLs share the plain canonical.
  return buildMetadata({
    title: pageNumber > 1 ? `${TITLE} - Page ${pageNumber}` : TITLE,
    description: DESCRIPTION,
    path: pageNumber > 1 ? `${BASE_PATH}?page=${pageNumber}` : BASE_PATH,
  });
}

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const currentPage = parsePageNumber(params.page);
  const sort = getSortOption(params.sort).value;

  const filters = await resolveCatalogFilters(params);
  const [categories, { products, total, totalPages }] = await Promise.all([
    getCategories(),
    getProducts({ page: currentPage, sort, ...filters.queryOptions }),
  ]);

  if (currentPage > 1 && currentPage > totalPages) notFound();

  return (
    <CatalogView
      eyebrow="Product Catalog"
      title={TITLE}
      description={DESCRIPTION}
      breadcrumbs={[{ label: "Products" }]}
      basePath={BASE_PATH}
      categories={categories}
      products={products}
      total={total}
      currentPage={currentPage}
      totalPages={totalPages}
      sort={sort}
      brands={filters.brands}
      grades={filters.grades}
      activeBrand={filters.activeBrand}
      activeGrade={filters.activeGrade}
    />
  );
}