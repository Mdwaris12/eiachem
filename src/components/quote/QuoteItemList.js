"use client";

import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import styles from "./QuoteItemList.module.css";

function getPriceText(item) {
  if (item.price !== null && item.price !== undefined) return `${formatPrice(item.price)} each`;

  const range = item.priceRange;
  if (range && range.min !== null && range.max !== null) {
    return range.min === range.max
      ? formatPrice(range.min)
      : `${formatPrice(range.min)} – ${formatPrice(range.max)}`;
  }

  return "Price on request";
}

function QuantityStepper({ item, onChange }) {
  return (
    <div className={styles.stepper}>
      <button
        type="button"
        className={styles.stepButton}
        onClick={() => onChange(item.quantity - 1)}
        disabled={item.quantity <= 1}
        aria-label={`Decrease quantity of ${item.name}`}
      >
        <Icon name="minus" size={14} />
      </button>
      <input
        type="number"
        className={styles.stepInput}
        min={1}
        max={quoteConfig.maxQuantity}
        value={item.quantity}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`Quantity of ${item.name}`}
      />
      <button
        type="button"
        className={styles.stepButton}
        onClick={() => onChange(item.quantity + 1)}
        disabled={item.quantity >= quoteConfig.maxQuantity}
        aria-label={`Increase quantity of ${item.name}`}
      >
        <Icon name="plus" size={14} />
      </button>
    </div>
  );
}

/**
 * List of quote items.
 * - `onQuantityChange(id, quantity)` enables the quantity stepper.
 * - `onOptionChange(id, name, value)` enables option selects for items added
 *   without an exact variation (for example from a product card).
 * - `onRemove(id)` shows the remove button.
 */
export default function QuoteItemList({
  items,
  onQuantityChange,
  onOptionChange,
  onRemove,
  onNavigate,
  size = "md",
}) {
  return (
    <ul className={cn(styles.list, styles[size])}>
      {items.map((item) => {
        const canEditOptions = Boolean(onOptionChange) && item.variationId === null;

        return (
          <li key={item.id} className={styles.item}>
            <Link href={item.path} className={styles.thumb} onClick={onNavigate} tabIndex={-1}>
              {item.image ? (
                <Image src={item.image} alt="" width={64} height={64} className={styles.image} />
              ) : (
                <Icon name="flask" size={24} />
              )}
            </Link>

            <div className={styles.info}>
              <Link href={item.path} className={styles.name} onClick={onNavigate}>
                {item.name}
              </Link>

              {item.casNumber || item.sku ? (
                <p className={styles.meta}>
                  {item.casNumber ? <span>CAS {item.casNumber}</span> : null}
                  {item.sku ? <span>No. {item.sku}</span> : null}
                </p>
              ) : null}

              {item.attributeOptions.length > 0 ? (
                canEditOptions ? (
                  <div className={styles.selects}>
                    {item.attributeOptions.map((attribute) => (
                      <label key={attribute.name} className={styles.selectLabel}>
                        <span className="visually-hidden">{attribute.name}</span>
                        <select
                          className={styles.select}
                          value={item.selected[attribute.name] || ""}
                          onChange={(event) =>
                            onOptionChange(item.id, attribute.name, event.target.value)
                          }
                        >
                          <option value="">Any {attribute.name.toLowerCase()}</option>
                          {attribute.options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                ) : (
                  <ul className={styles.options}>
                    {item.attributeOptions.map((attribute) => (
                      <li key={attribute.name}>
                        {attribute.name}:{" "}
                        <strong>
                          {item.selected[attribute.name] || quoteConfig.message.toBeConfirmed}
                        </strong>
                      </li>
                    ))}
                  </ul>
                )
              ) : null}

              <div className={styles.bottom}>
                {onQuantityChange ? (
                  <QuantityStepper
                    item={item}
                    onChange={(quantity) => onQuantityChange(item.id, quantity)}
                  />
                ) : (
                  <span className={styles.quantity}>Qty: {item.quantity}</span>
                )}
                <span className={styles.price}>{getPriceText(item)}</span>
              </div>
            </div>

            {onRemove ? (
              <button
                type="button"
                className={styles.remove}
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.name} from quote list`}
              >
                <Icon name="trash" size={18} />
              </button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
