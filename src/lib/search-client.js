/**
 * Loads the search index once per visit and creates the search engine.
 * The engine (and the fuzzy search library) is loaded only when a visitor
 * first uses the search box, so it does not slow down the first page load.
 */

let enginePromise = null;

export function loadSearchEngine() {
  if (!enginePromise) {
    enginePromise = Promise.all([
      fetch("/api/search-index").then((response) => {
        if (!response.ok) throw new Error(`Search index request failed (${response.status}).`);
        return response.json();
      }),
      import("./search-engine"),
    ])
      .then(([entries, { createSearchEngine }]) => createSearchEngine(entries))
      .catch((error) => {
        // Allow a new attempt on the next focus.
        enginePromise = null;
        throw error;
      });
  }

  return enginePromise;
}