/**
 * Builds the small, serializable object stored in the quote list.
 * It keeps only what the quote drawer and the WhatsApp message need.
 */
export function createQuoteItem(product, { variation = null, selected = {} } = {}) {
  const isVariable = product.type === "variable";
  const image = variation?.image || product.images[0] || null;

  return {
    productId: product.id,
    variationId: variation?.id ?? null,
    name: product.name,
    path: product.path,
    sku: variation?.sku || product.sku || "",
    casNumber: product.chemical.casNumber,
    formula: product.chemical.formula,
    image: image ? image.src : null,
    price: variation ? variation.price : isVariable ? null : product.price,
    priceRange: isVariable ? product.priceRange : null,
    attributeOptions: isVariable
      ? product.attributes
          .filter((attribute) => attribute.isVariation)
          .map((attribute) => ({ name: attribute.name, options: attribute.options }))
      : [],
    selected: { ...selected },
  };
}

/**
 * Two items with the same product, variation and options are the same line,
 * so adding again increases the quantity instead of adding a new line.
 */
export function getQuoteItemKey(item) {
  const options = Object.keys(item.selected || {})
    .sort()
    .map((name) => `${name}=${item.selected[name]}`)
    .join("|");

  return `${item.productId}:${item.variationId ?? ""}:${options}`;
}

export function createItemId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}