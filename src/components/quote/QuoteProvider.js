"use client";

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { trackEvent } from "@/lib/analytics";
import { createPersistentStore } from "@/lib/persistent-store";
import { createItemId, getQuoteItemKey } from "@/lib/quote-items";
import { QuoteContext } from "./QuoteContext";
import QuoteCheckout from "./QuoteCheckout";
import QuoteDrawer from "./QuoteDrawer";
import styles from "./QuoteProvider.module.css";

const EMPTY_ITEMS = [];
const EMPTY_CUSTOMER = {};

const itemsStore = createPersistentStore(quoteConfig.storageKey, EMPTY_ITEMS, Array.isArray);
const customerStore = createPersistentStore(
  quoteConfig.customerStorageKey,
  EMPTY_CUSTOMER,
  (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value)
);

function clampQuantity(quantity) {
  const number = Math.floor(Number(quantity) || 1);
  return Math.min(Math.max(number, 1), quoteConfig.maxQuantity);
}

/**
 * Holds the quote list, the saved customer details and the open/closed
 * state of the quote drawer and checkout. Wraps the whole site.
 */
export default function QuoteProvider({ children }) {
  const items = useSyncExternalStore(
    itemsStore.subscribe,
    itemsStore.getSnapshot,
    itemsStore.getServerSnapshot
  );
  const customer = useSyncExternalStore(
    customerStore.subscribe,
    customerStore.getSnapshot,
    customerStore.getServerSnapshot
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [checkout, setCheckout] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const showToast = useCallback((message, withAction = true) => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, withAction });
    toastTimer.current = setTimeout(() => setToast(null), 4000);
  }, []);

  const addItem = useCallback(
    (item, quantity = 1) => {
      const key = getQuoteItemKey(item);
      const current = itemsStore.getSnapshot();
      const existing = current.find((entry) => getQuoteItemKey(entry) === key);

      if (!existing && current.length >= quoteConfig.maxItems) {
        showToast(`Your quote list can hold up to ${quoteConfig.maxItems} items.`, false);
        return;
      }

      itemsStore.set((list) =>
        existing
          ? list.map((entry) =>
              entry.id === existing.id
                ? { ...entry, quantity: clampQuantity(entry.quantity + quantity) }
                : entry
            )
          : [...list, { ...item, id: createItemId(), quantity: clampQuantity(quantity) }]
      );

      trackEvent("add_to_quote", {
        item_id: item.sku || String(item.productId),
        item_name: item.name,
        quantity,
      });
      showToast(`${item.name} added to your quote list.`);
    },
    [showToast]
  );

  const updateItem = useCallback((id, changes) => {
    itemsStore.set((list) =>
      list.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              ...changes,
              ...(changes.quantity !== undefined
                ? { quantity: clampQuantity(changes.quantity) }
                : {}),
            }
          : entry
      )
    );
  }, []);

  const removeItem = useCallback((id) => {
    const removed = itemsStore.getSnapshot().find((entry) => entry.id === id);
    itemsStore.set((list) => list.filter((entry) => entry.id !== id));
    if (removed) trackEvent("remove_from_quote", { item_name: removed.name });
  }, []);

  const clearItems = useCallback(() => itemsStore.set(EMPTY_ITEMS), []);

  const saveCustomer = useCallback((values) => customerStore.set(values), []);

  const openDrawer = useCallback(() => {
    setToast(null);
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  /**
   * Opens the checkout. `source` is "single" for Get Quote on one product
   * and "list" when sending the whole quote list.
   */
  const startCheckout = useCallback((checkoutItems, source) => {
    setIsDrawerOpen(false);
    setToast(null);
    setCheckout({
      id: Date.now(),
      source,
      items: checkoutItems.map((item) => ({
        ...item,
        id: item.id || createItemId(),
        quantity: clampQuantity(item.quantity || 1),
      })),
    });
  }, []);

  const updateCheckoutQuantity = useCallback((id, quantity) => {
    setCheckout((current) =>
      current
        ? {
            ...current,
            items: current.items.map((item) =>
              item.id === id ? { ...item, quantity: clampQuantity(quantity) } : item
            ),
          }
        : current
    );
  }, []);

  const closeCheckout = useCallback(() => setCheckout(null), []);

  const itemCount = items.length;

  const value = useMemo(
    () => ({
      items,
      itemCount,
      customer,
      addItem,
      updateItem,
      removeItem,
      clearItems,
      saveCustomer,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      checkout,
      startCheckout,
      updateCheckoutQuantity,
      closeCheckout,
    }),
    [
      items,
      itemCount,
      customer,
      addItem,
      updateItem,
      removeItem,
      clearItems,
      saveCustomer,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      checkout,
      startCheckout,
      updateCheckoutQuantity,
      closeCheckout,
    ]
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <QuoteDrawer />
      <QuoteCheckout />

      <div className={styles.toastRegion} role="status" aria-live="polite">
        {toast ? (
          <div key={toast.id} className={styles.toast}>
            <Icon name="checkCircle" size={20} className={styles.toastIcon} />
            <p className={styles.toastMessage}>{toast.message}</p>
            {toast.withAction ? (
              <button type="button" className={styles.toastAction} onClick={openDrawer}>
                View list
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </QuoteContext.Provider>
  );
}
