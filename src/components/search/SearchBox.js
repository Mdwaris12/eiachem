"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Formula from "@/components/product/Formula";
import Icon from "@/components/ui/Icon";
import { catalogConfig } from "@/config/catalog";
import { trackEvent } from "@/lib/analytics";
import { formatPrice } from "@/lib/format";
import { loadSearchEngine } from "@/lib/search-client";
import { highlightMatch } from "@/lib/search-engine";
import { cn } from "@/lib/utils";
import styles from "./SearchBox.module.css";

const MATCH_LABELS = {
  cas: "CAS match",
  sku: "Product No. match",
  formula: "Formula match",
  synonym: "Also known as",
};

function getPriceText(entry) {
  if (entry.price !== null) return formatPrice(entry.price);
  if (entry.priceMin !== null && entry.priceMax !== null && entry.priceMin !== entry.priceMax) {
    return `${formatPrice(entry.priceMin)} – ${formatPrice(entry.priceMax)}`;
  }
  if (entry.priceMin !== null) return formatPrice(entry.priceMin);
  return "";
}

/**
 * Search input with live suggestions (accessible combobox).
 * `tone="dark"` styles the example chips for dark backgrounds.
 * Arrow keys move through suggestions, Enter opens one, and submitting
 * the form opens the full results page.
 */
export default function SearchBox({
  defaultValue = "",
  size = "md",
  tone = "light",
  autoFocus = false,
  showExamples = false,
  onNavigate,
  className,
}) {
  const router = useRouter();
  const listId = useId();
  const engineRef = useRef(null);
  const [query, setQuery] = useState(defaultValue);
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isOpen, setIsOpen] = useState(false);

  const runSearch = (value) => {
    if (!engineRef.current) return;
    setResults(engineRef.current(value, catalogConfig.searchSuggestionLimit));
    setActiveIndex(-1);
  };

  // Loads the search index on first use, then searches the current text.
  const ensureEngine = (currentValue) => {
    if (engineRef.current || status === "loading") return;
    setStatus("loading");

    loadSearchEngine()
      .then((engine) => {
        engineRef.current = engine;
        setStatus("ready");
        runSearch(currentValue);
      })
      .catch(() => setStatus("error"));
  };

  const goTo = (path) => {
    setIsOpen(false);
    onNavigate?.();
    router.push(path);
  };

  const submitSearch = (value) => {
    const trimmed = value.trim();
    if (trimmed.length < 2) return;
    trackEvent("search", { search_term: trimmed });
    goTo(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleChange = (event) => {
    const value = event.target.value;
    setQuery(value);
    setIsOpen(true);
    if (engineRef.current) runSearch(value);
    else ensureEngine(value);
  };

  const handleKeyDown = (event) => {
    if (!isOpen || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      trackEvent("search", { search_term: query.trim() });
      goTo(results[activeIndex].entry.path);
    } else if (event.key === "Escape" && query) {
      // Clears the text first. A second Escape closes the dialog.
      event.preventDefault();
      event.stopPropagation();
      setQuery("");
      setResults([]);
    }
  };

  const showPanel = isOpen && query.trim().length >= 2;
  const activeId = activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined;

  return (
    <div className={cn(styles.searchBox, styles[size], styles[tone], className)}>
      <form
        role="search"
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch(query);
        }}
      >
        <Icon name="search" size={size === "lg" ? 22 : 18} className={styles.searchIcon} />
        <input
          type="search"
          name="q"
          className={styles.input}
          value={query}
          placeholder={catalogConfig.searchPlaceholder}
          autoComplete="off"
          spellCheck={false}
          autoFocus={autoFocus}
          enterKeyHint="search"
          role="combobox"
          aria-label="Search chemicals"
          aria-expanded={showPanel}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          onChange={handleChange}
          onFocus={() => {
            setIsOpen(true);
            ensureEngine(query);
          }}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
        />
        {status === "loading" && showPanel ? (
          <span className={styles.spinner} aria-hidden="true" />
        ) : null}
        <button type="submit" className={styles.submit} aria-label="Search">
          <Icon name="arrowRight" size={18} />
        </button>
      </form>

      {showPanel ? (
        <div className={styles.panel}>
          {results.length > 0 ? (
            <ul id={listId} role="listbox" aria-label="Suggestions" className={styles.list}>
              {results.map((result, index) => {
                const { entry, matchType } = result;
                const priceText = getPriceText(entry);

                return (
                  <li
                    key={entry.id}
                    id={`${listId}-option-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    className={cn(styles.option, index === activeIndex && styles.active)}
                    // Prevents the input from losing focus before the click is handled.
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      trackEvent("search", { search_term: query.trim() });
                      goTo(entry.path);
                    }}
                    onMouseEnter={() => setActiveIndex(index)}
                  >
                    <span className={styles.thumb}>
                      {entry.image ? (
                        <Image src={entry.image} alt="" width={44} height={44} />
                      ) : (
                        <Icon name="flask" size={20} />
                      )}
                    </span>

                    <span className={styles.text}>
                      <span className={styles.name}>
                        {highlightMatch(entry.name, query).map((part, partIndex) =>
                          part.match ? <mark key={partIndex}>{part.text}</mark> : part.text
                        )}
                      </span>
                      <span className={styles.meta}>
                        {entry.cas ? <span>CAS {entry.cas}</span> : null}
                        {entry.formula ? <Formula value={entry.formula} /> : null}
                        {entry.sku ? <span>No. {entry.sku}</span> : null}
                      </span>
                    </span>

                    <span className={styles.side}>
                      {MATCH_LABELS[matchType] ? (
                        <span className={styles.badge}>{MATCH_LABELS[matchType]}</span>
                      ) : null}
                      {priceText ? <span className={styles.price}>{priceText}</span> : null}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className={styles.message}>
              {status === "loading"
                ? "Loading products…"
                : status === "error"
                  ? "Search is unavailable right now. Press Enter to try the full search."
                  : `No direct matches for "${query.trim()}". Press Enter to see all results.`}
            </p>
          )}

          <button
            type="button"
            className={styles.allResults}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => submitSearch(query)}
          >
            See all results for &ldquo;{query.trim()}&rdquo;
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      ) : null}

      {showExamples ? (
        <div className={styles.examples}>
          <span className={styles.examplesLabel}>Try:</span>
          {catalogConfig.searchExamples.map((example) => (
            <button
              key={example}
              type="button"
              className={styles.example}
              onClick={() => {
                setQuery(example);
                setIsOpen(true);
                if (engineRef.current) runSearch(example);
                else ensureEngine(example);
              }}
            >
              {example}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}