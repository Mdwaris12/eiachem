import { notFound } from "next/navigation";
import CatalogView from "@/components/product/CatalogView";
import { stripHtml } from "@/lib/format";
import {
  getBrandBySlug,
  getBrands,
  getCategories,
  getProducts,
  getSortOption,
  parsePageNumber,
  resolveCatalogFilters,
} from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

function getBrandDescription(brand) {
  return (
    stripHtml(brand.description) ||
    `${brand.name} products we supply, with grades, pack sizes and prices. Add them to your list and request a quote on WhatsApp.`
  );
}

export async function generateStaticParams() {
  const brands = await getBrands();
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  const brand = await getBrandBySlug(slug);
  if (!brand) return {};

  const pageNumber = parsePageNumber(page);

  return buildMetadata({
    title: pageNumber > 1 ? `${brand.name} Chemicals - Page ${pageNumber}` : `${brand.name} Chemicals`,
    description: getBrandDescription(brand),
    path: pageNumber > 1 ? `${brand.path}?page=${pageNumber}` : brand.path,
    images: brand.image ? [{ url: brand.image.src, alt: brand.name }] : undefined,
  });
}

export default async function BrandPage({ params, searchParams }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const brand = await getBrandBySlug(slug);
  if (!brand) notFound();

  const currentPage = parsePageNumber(query.page);
  const sort = getSortOption(query.sort).value;

  // The brand is fixed on a brand page, so only the grade filter is offered.
  const filters = await resolveCatalogFilters(query, { allowBrand: false });
  const [categories, { products, total, totalPages }] = await Promise.all([
    getCategories(),
    getProducts({ page: currentPage, sort, ...filters.queryOptions, brandId: brand.id }),
  ]);

  if (currentPage > 1 && currentPage > totalPages) notFound();

  return (
    <CatalogView
      eyebrow="Brand"
      title={brand.name}
      description={getBrandDescription(brand)}
      breadcrumbs={[{ label: "Brands", href: "/brands" }, { label: brand.name }]}
      basePath={brand.path}
      categories={categories}
      products={products}
      total={total}
      currentPage={currentPage}
      totalPages={totalPages}
      sort={sort}
      grades={filters.grades}
      activeGrade={filters.activeGrade}
    />
  );
}