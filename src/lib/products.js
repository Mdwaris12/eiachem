import "server-only";
import { cache } from "react";
import { catalogConfig, DEFAULT_SORT, SORT_OPTIONS } from "@/config/catalog";
import {
  normalizeBrand,
  normalizeCategory,
  normalizeProduct,
  normalizeVariation,
} from "./normalize";
import { decodeEntities } from "./format";
import { isWooCommerceConfigured, wcFetch, wcFetchAll } from "./woocommerce";

/**
 * Data functions used by pages and layouts.
 *
 * When WooCommerce is not configured yet (local development without
 * WordPress), they return empty results so the site still runs. When it is
 * configured, errors are thrown so Next.js keeps serving the last good page
 * instead of caching an empty one.
 */

const EMPTY_PRODUCT_LIST = { products: [], total: 0, totalPages: 0 };

function bySortOrder(a, b) {
  return a.menuOrder - b.menuOrder || a.name.localeCompare(b.name);
}

export function getSortOption(value) {
  return SORT_OPTIONS.find((option) => option.value === value) || SORT_OPTIONS[0];
}

export function parsePageNumber(value) {
  const page = Number.parseInt(value, 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

/* Categories */

export const getCategories = cache(async () => {
  if (!isWooCommerceConfigured()) return [];

  const data = await wcFetchAll("products/categories", {
    params: { hide_empty: true },
    tags: ["categories"],
  });

  return data
    .map(normalizeCategory)
    .filter((category) => !catalogConfig.hiddenCategorySlugs.includes(category.slug))
    .sort(bySortOrder);
});

export async function getTopLevelCategories() {
  const categories = await getCategories();
  return categories.filter((category) => category.parentId === 0);
}

export async function getCategoryBySlug(slug) {
  const categories = await getCategories();
  return categories.find((category) => category.slug === slug) || null;
}

/* Brands */

export const getBrands = cache(async () => {
  if (!isWooCommerceConfigured()) return [];

  try {
    const data = await wcFetchAll("products/brands", {
      params: { hide_empty: true },
      tags: ["brands"],
    });
    return data.map(normalizeBrand).sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    // The brands endpoint does not exist when WooCommerce Brands is disabled.
    if (error.status === 404) return [];
    throw error;
  }
});

export async function getBrandBySlug(slug) {
  const brands = await getBrands();
  return brands.find((brand) => brand.slug === slug) || null;
}

/* Products */

export async function getProducts({
  page = 1,
  perPage = catalogConfig.productsPerPage,
  categoryId,
  brandId,
  sort = DEFAULT_SORT,
  include,
  featured,
  attribute,
  attributeTermId,
} = {}) {
  if (!isWooCommerceConfigured()) return EMPTY_PRODUCT_LIST;

  const sortOption = getSortOption(sort);
  const { data, total, totalPages } = await wcFetch("products", {
    params: {
      status: "publish",
      page,
      per_page: perPage,
      category: categoryId,
      brand: brandId,
      include,
      featured: featured ? true : undefined,
      attribute: attribute && attributeTermId ? attribute : undefined,
      attribute_term: attribute && attributeTermId ? attributeTermId : undefined,
      orderby: include ? "include" : sortOption.orderby,
      order: sortOption.order,
    },
    tags: ["products"],
  });

  return { products: data.map(normalizeProduct), total, totalPages };
}

export const getProductBySlug = cache(async (slug) => {
  if (!isWooCommerceConfigured()) return null;

  const { data } = await wcFetch("products", {
    params: { slug, status: "publish" },
    tags: ["products", `product-${slug}`],
  });

  return data.length > 0 ? normalizeProduct(data[0]) : null;
});

export async function getProductVariations(product) {
  if (!isWooCommerceConfigured() || product.type !== "variable") return [];

  const data = await wcFetchAll(`products/${product.id}/variations`, {
    tags: ["products", `product-${product.slug}`],
  });

  return data
    .filter((variation) => !variation.status || variation.status === "publish")
    .map(normalizeVariation);
}

export async function getProductsByIds(ids = []) {
  if (!isWooCommerceConfigured() || ids.length === 0) return [];

  const { products } = await getProducts({ include: ids, perPage: ids.length });
  return products;
}

/**
 * Returns the slugs of the latest products to pre-render at build time.
 */
export async function getProductSlugsForBuild() {
  if (!isWooCommerceConfigured()) return [];

  const { data } = await wcFetch("products", {
    params: {
      status: "publish",
      per_page: Math.min(catalogConfig.prebuildProductCount, 100),
      orderby: "date",
      order: "desc",
      _fields: "slug",
    },
    tags: ["products"],
  });

  return data.map((product) => product.slug);
}

/**
 * Products marked as featured (star icon in WooCommerce), or the latest
 * products when none are featured.
 */
export async function getFeaturedProducts(count = 8) {
  const { products } = await getProducts({ featured: true, perPage: count });
  if (products.length > 0) return products;

  const latest = await getProducts({ perPage: count });
  return latest.products;
}

/**
 * Total number of published products, for the home page stats.
 */
export async function getProductCount() {
  const { total } = await getProducts({ perPage: 1 });
  return total;
}

/**
 * Products that have a safety data sheet or certificate of analysis,
 * for the SDS Library page.
 */
export async function getProductDocuments() {
  if (!isWooCommerceConfigured()) return [];

  const data = await wcFetchAll("products", {
    params: { status: "publish", _fields: "id,name,slug,sku,brands,chemical" },
    tags: ["products"],
  });

  return data
    .map(normalizeProduct)
    .filter((product) => product.chemical.sdsFile?.url || product.chemical.coaFile?.url)
    .map((product) => ({
      id: product.id,
      name: product.name,
      path: product.path,
      sku: product.sku,
      casNumber: product.chemical.casNumber,
      brand: product.brands[0]?.name || "",
      sdsUrl: product.chemical.sdsFile?.url || null,
      coaUrl: product.chemical.coaFile?.url || null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Every published product slug with its last modified date, for the sitemap.
 */
export async function getProductsForSitemap() {
  if (!isWooCommerceConfigured()) return [];

  const data = await wcFetchAll("products", {
    params: { status: "publish", _fields: "slug,date_modified_gmt" },
    tags: ["products"],
  });

  return data.map((product) => ({
    path: `/products/${product.slug}`,
    lastModified: product.date_modified_gmt ? `${product.date_modified_gmt}Z` : undefined,
  }));
}

/**
 * Terms of the Grade attribute (AR, LR, HPLC ...) for the listing filter.
 * Returns an empty list when the attribute does not exist yet.
 */
export const getGradeTerms = cache(async () => {
  if (!isWooCommerceConfigured()) return [];

  const attributes = await wcFetchAll("products/attributes", { tags: ["attributes"] });
  const grade = attributes.find((attribute) => attribute.slug === catalogConfig.gradeAttributeSlug);
  if (!grade) return [];

  const terms = await wcFetchAll(`products/attributes/${grade.id}/terms`, {
    params: { hide_empty: true },
    tags: ["attributes"],
  });

  return terms
    .map((term) => ({ id: term.id, name: decodeEntities(term.name), slug: term.slug, count: term.count || 0 }))
    .sort((a, b) => a.name.localeCompare(b.name));
});

/**
 * Reads the brand and grade filters from the URL and turns them into
 * WooCommerce query options. Unknown values are ignored.
 */
export async function resolveCatalogFilters(searchParams, { allowBrand = true } = {}) {
  const [brands, grades] = await Promise.all([allowBrand ? getBrands() : [], getGradeTerms()]);
  const brand = allowBrand ? brands.find((item) => item.slug === searchParams.brand) || null : null;
  const grade = grades.find((item) => item.slug === searchParams.grade) || null;

  return {
    brands,
    grades,
    activeBrand: brand?.slug || "",
    activeGrade: grade?.slug || "",
    queryOptions: {
      ...(brand ? { brandId: brand.id } : {}),
      ...(grade ? { attribute: catalogConfig.gradeAttributeSlug, attributeTermId: grade.id } : {}),
    },
  };
}