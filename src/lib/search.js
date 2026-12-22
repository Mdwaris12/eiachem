import "server-only";
import { cache } from "react";
import { normalizeProduct } from "./normalize";
import { createSearchEngine } from "./search-engine";
import { isWooCommerceConfigured, wcFetchAll } from "./woocommerce";

/**
 * Server side of the search: builds a compact index of every product.
 * The same index is sent to the browser for live suggestions.
 */

const INDEX_FIELDS = [
  "id",
  "name",
  "slug",
  "sku",
  "type",
  "price",
  "regular_price",
  "on_sale",
  "price_range",
  "images",
  "categories",
  "brands",
  "chemical",
].join(",");

function toSearchEntry(product) {
  return {
    id: product.id,
    name: product.name,
    path: product.path,
    sku: product.sku,
    cas: product.chemical.casNumber,
    formula: product.chemical.formula,
    synonyms: product.chemical.synonyms,
    brand: product.brands[0]?.name || "",
    category: product.categories[0]?.name || "",
    image: product.images[0]?.src || null,
    price: product.type === "variable" ? null : product.price,
    priceMin: product.priceRange?.min ?? null,
    priceMax: product.priceRange?.max ?? null,
  };
}

export const getSearchIndex = cache(async () => {
  if (!isWooCommerceConfigured()) return [];

  const data = await wcFetchAll("products", {
    params: { status: "publish", _fields: INDEX_FIELDS },
    tags: ["products", "search-index"],
  });

  return data.map(normalizeProduct).map(toSearchEntry);
});

const getServerSearchEngine = cache(async () => createSearchEngine(await getSearchIndex()));

export async function searchCatalog(query, limit) {
  const search = await getServerSearchEngine();
  return search(query, limit);
}