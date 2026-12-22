import { catalogConfig } from "@/config/catalog";

const wholePriceFormatter = new Intl.NumberFormat(catalogConfig.locale, {
  style: "currency",
  currency: catalogConfig.currency,
  maximumFractionDigits: 0,
});

const decimalPriceFormatter = new Intl.NumberFormat(catalogConfig.locale, {
  style: "currency",
  currency: catalogConfig.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formats a price in the store currency. Whole amounts show no decimals
 * (₹1,200) and others always show two (₹1,234.50).
 */
export function formatPrice(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "";
  const formatter = Number.isInteger(value) ? wholePriceFormatter : decimalPriceFormatter;
  return formatter.format(value);
}

/**
 * Converts a WooCommerce price string into a number, or null when empty.
 */
export function toPrice(value) {
  if (value === null || value === undefined || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

const NAMED_ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  ndash: "–",
  mdash: "—",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
  deg: "°",
  reg: "®",
  trade: "™",
  copy: "©",
  times: "×",
  micro: "µ",
  plusmn: "±",
};

/**
 * Decodes HTML entities that WordPress adds to titles and names.
 */
export function decodeEntities(text = "") {
  return String(text).replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const isHex = entity[1].toLowerCase() === "x";
      const code = parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }

    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

export function stripHtml(html = "") {
  return decodeEntities(String(html).replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

export function truncate(text = "", maxLength = 160) {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > maxLength * 0.6 ? lastSpace : cut.length).trim()}…`;
}

/**
 * Splits a chemical formula into plain and subscript parts.
 * "CuSO4.5H2O" becomes Cu S O(4) · 5 H(2) O, where numbers after an element
 * or a closing bracket are subscripts and a leading hydrate count is not.
 */
export function parseFormula(formula = "") {
  const normalized = String(formula).trim().replace(/\s*[.*]\s*/g, "·");
  const parts = [];
  let previousWasSubscript = false;

  for (let index = 0; index < normalized.length; index += 1) {
    const char = normalized[index];
    const previous = normalized[index - 1] || "";
    const isSubscript =
      /\d/.test(char) &&
      (/[A-Za-z)\]]/.test(previous) || (previousWasSubscript && /\d/.test(previous)));
    const last = parts[parts.length - 1];

    if (last && last.subscript === isSubscript) {
      last.text += char;
    } else {
      parts.push({ text: char, subscript: isSubscript });
    }

    previousWasSubscript = isSubscript;
  }

  return parts;
}
