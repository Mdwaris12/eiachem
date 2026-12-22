"use client";

import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { siteConfig } from "@/config/site";
import { useQuote } from "@/hooks/useQuote";
import QuoteItemList from "./QuoteItemList";
import styles from "./QuotePageView.module.css";

const { labels } = quoteConfig;

/**
 * Full-page version of the quote list for the /quote page.
 */
export default function QuotePageView() {
  const { items, updateItem, removeItem, clearItems, startCheckout } = useQuote();

  const handleOptionChange = (id, name, value) => {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;

    const selected = { ...item.selected };
    if (value) selected[name] = value;
    else delete selected[name];

    updateItem(id, { selected });
  };

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>
          <Icon name="flask" size={40} />
        </span>
        <h2 className={styles.emptyTitle}>{labels.emptyList}</h2>
        <p className={styles.emptyText}>{labels.emptyListHint}</p>
        <Button href="/products" size="lg">
          Browse Chemicals
          <Icon name="arrowRight" size={18} />
        </Button>
      </div>
    );
  }

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={styles.layout}>
      <section className={styles.listCard} aria-label="Items in your quote list">
        <div className={styles.listHeader}>
          <h2 className={styles.listTitle}>
            {items.length} {items.length === 1 ? "item" : "items"}
          </h2>
          <Button variant="ghost" size="sm" onClick={clearItems}>
            <Icon name="trash" size={16} />
            {labels.clearList}
          </Button>
        </div>
        <QuoteItemList
          items={items}
          onQuantityChange={(id, quantity) => updateItem(id, { quantity })}
          onOptionChange={handleOptionChange}
          onRemove={removeItem}
        />
      </section>

      <aside className={styles.summary}>
        <h2 className={styles.summaryTitle}>Quote Summary</h2>
        <dl className={styles.totals}>
          <div>
            <dt>Products</dt>
            <dd>{items.length}</dd>
          </div>
          <div>
            <dt>Total packs</dt>
            <dd>{totalQuantity}</dd>
          </div>
        </dl>
        <Button size="lg" fullWidth onClick={() => startCheckout(items, "list")}>
          <Icon name="chat" size={20} />
          {labels.requestQuote}
        </Button>
        <p className={styles.note}>{labels.actionNote}</p>
        <ol className={styles.steps}>
          <li>Fill in your contact details</li>
          <li>Choose a WhatsApp number</li>
          <li>Tap send in WhatsApp and {siteConfig.name} will reply</li>
        </ol>
      </aside>
    </div>
  );
}