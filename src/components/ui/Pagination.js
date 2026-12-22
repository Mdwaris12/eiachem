import Link from "next/link";
import { cn } from "@/lib/utils";
import Icon from "./Icon";
import styles from "./Pagination.module.css";

/**
 * Builds the visible page numbers, for example: 1 … 4 5 6 … 12
 */
function getPageItems(currentPage, totalPages) {
  const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  const sorted = [...pages].filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);
  const items = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push("gap");
    items.push(page);
  });

  return items;
}

/**
 * Link-based pagination so every page is crawlable.
 * `buildHref(page)` returns the URL for a page number.
 */
export default function Pagination({ currentPage, totalPages, buildHref }) {
  if (totalPages <= 1) return null;

  const items = getPageItems(currentPage, totalPages);
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      {hasPrevious ? (
        <Link href={buildHref(currentPage - 1)} className={styles.step} rel="prev">
          <Icon name="chevronRight" size={16} className={styles.flip} />
          <span>Previous</span>
        </Link>
      ) : (
        <span className={cn(styles.step, styles.disabled)} aria-hidden="true">
          <Icon name="chevronRight" size={16} className={styles.flip} />
          <span>Previous</span>
        </span>
      )}

      <ol className={styles.pages}>
        {items.map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} className={styles.gap} aria-hidden="true">
              &hellip;
            </li>
          ) : (
            <li key={item}>
              <Link
                href={buildHref(item)}
                className={cn(styles.page, item === currentPage && styles.active)}
                aria-current={item === currentPage ? "page" : undefined}
                aria-label={`Page ${item}`}
              >
                {item}
              </Link>
            </li>
          )
        )}
      </ol>

      {hasNext ? (
        <Link href={buildHref(currentPage + 1)} className={styles.step} rel="next">
          <span>Next</span>
          <Icon name="chevronRight" size={16} />
        </Link>
      ) : (
        <span className={cn(styles.step, styles.disabled)} aria-hidden="true">
          <span>Next</span>
          <Icon name="chevronRight" size={16} />
        </span>
      )}
    </nav>
  );
}
