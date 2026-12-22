"use client";

import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { useQuote } from "@/hooks/useQuote";
import { cn } from "@/lib/utils";
import styles from "./QuoteToggle.module.css";

/**
 * Header button that opens the quote drawer and shows the item count.
 */
export default function QuoteToggle({ className }) {
  const { itemCount, openDrawer, isDrawerOpen } = useQuote();

  return (
    <button
      type="button"
      className={cn(styles.toggle, className)}
      onClick={openDrawer}
      aria-haspopup="dialog"
      aria-expanded={isDrawerOpen}
      aria-label={`${quoteConfig.labels.quoteList}, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
    >
      <Icon name="clipboard" size={20} />
      <span className={styles.label}>{quoteConfig.labels.quoteList}</span>
      {itemCount > 0 ? (
        <span key={itemCount} className={styles.badge} aria-hidden="true">
          {itemCount}
        </span>
      ) : null}
    </button>
  );
}
