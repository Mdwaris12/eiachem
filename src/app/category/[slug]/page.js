import { notFound } from "next/navigation";
import CatalogView from "@/components/product/CatalogView";
import { stripHtml } from "@/lib/format";
import {
  getCategories,
  getCategoryBySlug,
  getProducts,
  getSortOption,
  parsePageNumber,
  resolveCatalogFilters,
} from "@/lib/products";
import { buildMetadata } from "@/lib/seo";

function getCategoryDescription(category) {
  return (
    stripHtml(category.description) ||
    `${category.name} for lab and industrial use, in different grades and pack sizes. Check CAS numbers and prices, then send us a quote request on WhatsApp.`
  );
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  const pageNumber = parsePageNumber(page);
  const basePath = category.path;

  return buildMetadata({
    title: pageNumber > 1 ? `${category.name} - Page ${pageNumber}` : category.name,
    description: getCategoryDescription(category),
    path: pageNumber > 1 ? `${basePath}?page=${pageNumber}` : basePath,
    images: category.image
      ? [{ url: category.image.src, alt: category.image.alt || category.name }]
      : undefined,
  });
}

export default async function CategoryPage({ params, searchParams }) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const currentPage = parsePageNumber(query.page);
  const sort = getSortOption(query.sort).value;

  const filters = await resolveCatalogFilters(query);
  const [categories, { products, total, totalPages }] = await Promise.all([
    getCategories(),
    getProducts({ page: currentPage, sort, categoryId: category.id, ...filters.queryOptions }),
  ]);

  if (currentPage > 1 && currentPage > totalPages) notFound();

  const parent = categories.find((item) => item.id === category.parentId);
  const breadcrumbs = [
    { label: "Products", href: "/products" },
    ...(parent ? [{ label: parent.name, href: parent.path }] : []),
    { label: category.name },
  ];

  return (
    <CatalogView
      eyebrow="Category"
      title={category.name}
      description={getCategoryDescription(category)}
      breadcrumbs={breadcrumbs}
      basePath={category.path}
      categories={categories}
      activeCategorySlug={category.slug}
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