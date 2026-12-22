"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { useQuote } from "@/hooks/useQuote";
import QuoteItemList from "./QuoteItemList";
import styles from "./QuoteDrawer.module.css";

const { labels } = quoteConfig;

/**
 * Slide-in quote list. Built on the native <dialog> element, which handles
 * the Escape key, focus and the backdrop.
 */
export default function QuoteDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateItem,
    removeItem,
    clearItems,
    startCheckout,
  } = useQuote();
  const dialogRef = useRef(null);

  // Keeps the native dialog in sync with React state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isDrawerOpen && !dialog.open) dialog.showModal();
    if (!isDrawerOpen && dialog.open) dialog.close();
  }, [isDrawerOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) closeDrawer();
  };

  const handleOptionChange = (id, name, value) => {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;

    const selected = { ...item.selected };
    if (value) selected[name] = value;
    else delete selected[name];

    updateItem(id, { selected });
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.drawer}
      onClose={closeDrawer}
      onClick={handleBackdropClick}
      aria-labelledby="quote-drawer-title"
    >
      <div className={styles.header}>
        <h2 id="quote-drawer-title" className={styles.title}>
          <Icon name="clipboard" size={22} />
          {labels.quoteList}
          <span className={styles.count}>{items.length}</span>
        </h2>
        <button
          type="button"
          className={styles.close}
          onClick={closeDrawer}
          aria-label="Close quote list"
        >
          <Icon name="close" size={22} />
        </button>
      </div>

      {items.length > 0 ? (
        <>
          <div className={styles.body}>
            <QuoteItemList
              items={items}
              onQuantityChange={(id, quantity) => updateItem(id, { quantity })}
              onOptionChange={handleOptionChange}
              onRemove={removeItem}
              onNavigate={closeDrawer}
            />
          </div>

          <div className={styles.footer}>
            <Button fullWidth size="lg" onClick={() => startCheckout(items, "list")}>
              <Icon name="chat" size={20} />
              {labels.requestQuote} ({items.length})
            </Button>
            <div className={styles.secondary}>
              <Button href="/quote" variant="ghost" size="sm" onClick={closeDrawer}>
                {labels.viewFullList}
              </Button>
              <Button variant="ghost" size="sm" onClick={clearItems}>
                <Icon name="trash" size={16} />
                {labels.clearList}
              </Button>
            </div>
          </div>
        </>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <Icon name="flask" size={36} />
          </span>
          <p className={styles.emptyTitle}>{labels.emptyList}</p>
          <p className={styles.emptyText}>{labels.emptyListHint}</p>
          <Button href="/products" onClick={closeDrawer}>
            Browse Chemicals
            <Icon name="arrowRight" size={18} />
          </Button>
        </div>
      )}
    </dialog>
  );
}
