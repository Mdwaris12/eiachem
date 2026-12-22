import Fuse from "fuse.js";

/**
 * Chemical-aware product search used by both the live suggestions (browser)
 * and the search results page (server).
 *
 * Matching order, strongest first:
 *   CAS number (with or without dashes), product number (SKU), molecular
 *   formula (C2H6O or C₂H₆O), product name and synonyms, then fuzzy matching
 *   for spelling mistakes.
 */

const SUBSCRIPT_DIGITS = "₀₁₂₃₄₅₆₇₈₉";

/**
 * Lowercases, removes accents, turns subscript digits into normal digits
 * and replaces every symbol with a space.
 */
export function normalizeSearchText(value = "") {
  return String(value)
    .replace(/[₀-₉]/g, (digit) => String(SUBSCRIPT_DIGITS.indexOf(digit)))
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function compact(value) {
  return normalizeSearchText(value).replace(/ /g, "");
}

function isNumericQuery(query) {
  return /^[\d\s-]+$/.test(query.trim());
}

/**
 * Number of single-letter edits needed to turn one word into another.
 * Used to catch spelling mistakes such as "etanol" or "sulfuric".
 */
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;

  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);

  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= b.length; j += 1) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    previous = current;
  }

  return previous[b.length];
}

function prepare(entry) {
  const name = normalizeSearchText(entry.name);
  const synonyms = (entry.synonyms || []).map(normalizeSearchText);

  return {
    entry,
    name,
    nameCompact: compact(entry.name),
    tokens: [...name.split(" "), ...synonyms.flatMap((synonym) => synonym.split(" "))].filter(Boolean),
    synonyms,
    cas: String(entry.cas || "").replace(/\D/g, ""),
    formula: compact(entry.formula),
    sku: compact(entry.sku),
  };
}

export function createSearchEngine(entries) {
  const prepared = entries.map(prepare);

  const fuse = new Fuse(prepared, {
    keys: [
      { name: "name", weight: 3 },
      { name: "synonyms", weight: 2 },
      { name: "formula", weight: 1 },
      { name: "sku", weight: 1 },
    ],
    threshold: 0.34,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
  });

  /**
   * Returns up to `limit` results as { entry, score, matchType }.
   */
  return function search(rawQuery, limit = 8) {
    const query = normalizeSearchText(rawQuery);
    if (query.length < 2) return [];

    const queryCompact = query.replace(/ /g, "");
    const queryDigits = String(rawQuery).replace(/\D/g, "");
    const numeric = isNumericQuery(rawQuery);
    const words = query.split(" ");
    const scored = new Map();

    const add = (item, score, matchType) => {
      const previous = scored.get(item.entry.id);
      if (!previous || previous.score < score) {
        scored.set(item.entry.id, { entry: item.entry, score, matchType });
      }
    };

    prepared.forEach((item) => {
      if (numeric && queryDigits.length >= 4 && item.cas) {
        if (item.cas === queryDigits) add(item, 100, "cas");
        else if (item.cas.startsWith(queryDigits)) add(item, 75, "cas");
      }

      if (item.sku) {
        if (item.sku === queryCompact) add(item, 95, "sku");
        else if (queryCompact.length >= 3 && item.sku.startsWith(queryCompact)) add(item, 70, "sku");
      }

      if (item.formula) {
        if (item.formula === queryCompact) add(item, 90, "formula");
        else if (/\d/.test(queryCompact) && queryCompact.length >= 3 && item.formula.startsWith(queryCompact)) {
          add(item, 65, "formula");
        }
      }

      // Name and synonyms only match from the start of a word, so "ethanol"
      // does not match "methanol".
      if (item.name === query) add(item, 92, "name");
      else if (item.name.startsWith(query)) add(item, 80, "name");
      else if (` ${item.name}`.includes(` ${query}`)) add(item, 70, "name");
      else if (queryCompact.length >= 4 && item.nameCompact.startsWith(queryCompact)) add(item, 66, "name");

      item.synonyms.forEach((synonym) => {
        if (synonym === query) add(item, 85, "synonym");
        else if (` ${synonym}`.includes(` ${query}`)) add(item, 60, "synonym");
      });

      // Every word starts a word in the name or synonyms, for example "chloride sodium"
      if (words.length > 1 && words.every((word) => item.tokens.some((token) => token.startsWith(word)))) {
        add(item, 62, "name");
      }

      // Spelling mistakes in a single word: one edit for short words, two for long ones
      if (words.length === 1 && query.length >= 4 && !numeric) {
        const allowed = query.length >= 7 ? 2 : 1;
        if (item.tokens.some((token) => editDistance(query, token) <= allowed)) {
          add(item, 50, "spelling");
        }
      }
    });

    const results = [...scored.values()].sort(
      (a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name)
    );

    // Fuzzy matching is a last resort for when nothing else matched,
    // so it never pushes loosely related products into good results.
    if (results.length === 0 && !numeric) {
      fuse.search(query, { limit: limit * 2 }).forEach((result) => {
        if (!scored.has(result.item.entry.id)) {
          scored.set(result.item.entry.id, true);
          results.push({
            entry: result.item.entry,
            score: Math.round(40 * (1 - result.score)),
            matchType: "fuzzy",
          });
        }
      });
    }

    return results.slice(0, limit);
  };
}

/**
 * Splits text into parts so the matched part can be highlighted.
 */
export function highlightMatch(text, rawQuery) {
  const query = String(rawQuery || "").trim().toLowerCase();
  if (query.length < 2) return [{ text, match: false }];

  const index = text.toLowerCase().indexOf(query);
  if (index === -1) return [{ text, match: false }];

  return [
    { text: text.slice(0, index), match: false },
    { text: text.slice(index, index + query.length), match: true },
    { text: text.slice(index + query.length), match: false },
  ].filter((part) => part.text);
}