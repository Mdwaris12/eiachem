import { DEFAULT_SORT } from "@/config/catalog";

/**
 * Builds a catalog URL that keeps the current filters and sort order.
 * Default values are left out so URLs stay short and clean.
 */
export function buildCatalogHref(basePath, { page = 1, sort = DEFAULT_SORT, brand = "", grade = "" } = {}) {
  const params = new URLSearchParams();

  if (brand) params.set("brand", brand);
  if (grade) params.set("grade", grade);
  if (sort && sort !== DEFAULT_SORT) params.set("sort", sort);
  if (page > 1) params.set("page", String(page));

  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}