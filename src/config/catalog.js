/**
 * Catalog settings: currency, listing size, sort options and hazard labels.
 *
 * Categories and brands are managed in WooCommerce, so they are not listed
 * here. Add or edit them in WordPress and the website picks them up.
 */

export const catalogConfig = {
  currency: "INR",
  locale: "en-IN",
  productsPerPage: 24,

  // Search box text and example searches shown to visitors.
  searchPlaceholder: "Search by name, CAS No., product No. or formula",
  searchExamples: ["Ethanol", "64-17-5", "H2SO4", "Sodium chloride"],
  searchSuggestionLimit: 8,
  searchResultLimit: 48,

  // Short note shown under the price on product pages.
  priceNote: "Prices are indicative. The final rate, GST and freight are confirmed in the quotation.",

  // Number of latest products pre-rendered at build time. The rest are
  // rendered on the first visit and then cached.
  prebuildProductCount: 100,

  // Categories that should never appear on the website.
  hiddenCategorySlugs: ["uncategorized"],

  // WooCommerce attribute slug used for the Grade filter on listing pages.
  gradeAttributeSlug: "pa_grade",

  // Attribute names (lowercase) used to show grades and pack sizes on cards.
  gradeAttributeNames: ["grade"],
  packSizeAttributeNames: ["pack size", "pack-size", "size"],
};

export const SORT_OPTIONS = [
  { value: "latest", label: "Latest", orderby: "date", order: "desc" },
  { value: "name-asc", label: "Name: A to Z", orderby: "title", order: "asc" },
  { value: "name-desc", label: "Name: Z to A", orderby: "title", order: "desc" },
  { value: "price-asc", label: "Price: Low to High", orderby: "price", order: "asc" },
  { value: "price-desc", label: "Price: High to Low", orderby: "price", order: "desc" },
];

export const DEFAULT_SORT = SORT_OPTIONS[0].value;

/**
 * GHS hazard pictograms. Keys match the ACF checkbox values.
 * To show the official pictograms, place GHS01.svg to GHS09.svg in
 * /public/images/ghs/ and set `showGhsImages` to true.
 */
export const showGhsImages = false;

export const GHS_HAZARDS = {
  GHS01: { label: "Explosive" },
  GHS02: { label: "Flammable" },
  GHS03: { label: "Oxidizing" },
  GHS04: { label: "Compressed Gas" },
  GHS05: { label: "Corrosive" },
  GHS06: { label: "Acute Toxicity" },
  GHS07: { label: "Harmful / Irritant" },
  GHS08: { label: "Health Hazard" },
  GHS09: { label: "Environmental Hazard" },
};