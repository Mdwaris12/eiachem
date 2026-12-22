import { decodeEntities, toPrice } from "./format";

/**
 * Converts raw WooCommerce REST API objects into the clean shapes used by
 * the website. Components never read raw API fields directly.
 */

function normalizeTerm(term) {
  return {
    id: term.id,
    name: decodeEntities(term.name),
    slug: term.slug,
  };
}

export function normalizeImage(image) {
  if (!image?.src) return null;

  return {
    id: image.id,
    src: image.src,
    alt: decodeEntities(image.alt || image.name || ""),
  };
}

export function normalizeChemical(raw) {
  const chemical = raw || {};

  return {
    casNumber: (chemical.cas_number || "").trim(),
    formula: (chemical.molecular_formula || "").trim(),
    molecularWeight: (chemical.molecular_weight || "").trim(),
    purity: (chemical.purity || "").trim(),
    hsnCode: (chemical.hsn_code || "").trim(),
    signalWord: (chemical.signal_word || "").trim(),
    synonyms: (chemical.synonyms || "")
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean),
    hazards: Array.isArray(chemical.ghs_hazards) ? chemical.ghs_hazards : [],
    storage: (chemical.storage_conditions || "").trim(),
    sdsFile: chemical.sds_file || null,
    coaFile: chemical.coa_file || null,
  };
}

function normalizeAttribute(attribute) {
  return {
    id: attribute.id,
    name: decodeEntities(attribute.name),
    options: (attribute.options || []).map(decodeEntities),
    isVariation: Boolean(attribute.variation),
    isVisible: attribute.visible !== false,
  };
}

function normalizeSelectedAttribute(attribute) {
  return {
    name: decodeEntities(attribute.name),
    option: decodeEntities(attribute.option || ""),
  };
}

export function normalizeProduct(raw) {
  const priceRange = raw.price_range
    ? {
        min: toPrice(raw.price_range.min_price),
        max: toPrice(raw.price_range.max_price),
        minRegular: toPrice(raw.price_range.min_regular_price),
        maxRegular: toPrice(raw.price_range.max_regular_price),
      }
    : null;

  return {
    id: raw.id,
    slug: raw.slug,
    path: `/products/${raw.slug}`,
    name: decodeEntities(raw.name),
    type: raw.type,
    sku: raw.sku || "",
    price: toPrice(raw.price),
    regularPrice: toPrice(raw.regular_price),
    salePrice: toPrice(raw.sale_price),
    onSale: Boolean(raw.on_sale),
    priceRange,
    stockStatus: raw.stock_status || "instock",
    shortDescription: raw.short_description || "",
    description: raw.description || "",
    images: (raw.images || []).map(normalizeImage).filter(Boolean),
    categories: (raw.categories || []).map(normalizeTerm),
    brands: (raw.brands || []).map(normalizeTerm),
    attributes: (raw.attributes || []).map(normalizeAttribute),
    defaultAttributes: (raw.default_attributes || []).map(normalizeSelectedAttribute),
    relatedIds: raw.related_ids || [],
    chemical: normalizeChemical(raw.chemical),
    dateModified: raw.date_modified_gmt ? `${raw.date_modified_gmt}Z` : null,
  };
}

export function normalizeVariation(raw) {
  return {
    id: raw.id,
    sku: raw.sku || "",
    price: toPrice(raw.price),
    regularPrice: toPrice(raw.regular_price),
    salePrice: toPrice(raw.sale_price),
    onSale: Boolean(raw.on_sale),
    stockStatus: raw.stock_status || "instock",
    image: normalizeImage(raw.image),
    attributes: (raw.attributes || []).map(normalizeSelectedAttribute),
  };
}

export function normalizeCategory(raw) {
  return {
    id: raw.id,
    name: decodeEntities(raw.name),
    slug: raw.slug,
    path: `/category/${raw.slug}`,
    parentId: raw.parent || 0,
    description: raw.description || "",
    count: raw.count || 0,
    image: normalizeImage(raw.image),
    menuOrder: raw.menu_order || 0,
  };
}

export function normalizeBrand(raw) {
  return {
    id: raw.id,
    name: decodeEntities(raw.name),
    slug: raw.slug,
    path: `/brands/${raw.slug}`,
    description: raw.description || "",
    count: raw.count || 0,
    image: normalizeImage(raw.image),
  };
}
