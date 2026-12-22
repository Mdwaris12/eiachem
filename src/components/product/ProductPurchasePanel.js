"use client";

import { useMemo, useState } from "react";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import GetQuoteButton from "@/components/quote/GetQuoteButton";
import { catalogConfig } from "@/config/catalog";
import { quoteConfig } from "@/config/quote";
import { createQuoteItem } from "@/lib/quote-items";
import { cn } from "@/lib/utils";
import {
  findMatchingVariation,
  getDefaultSelection,
  getVariationPriceRange,
  isOptionAvailable,
} from "@/lib/variations";
import PriceDisplay from "./PriceDisplay";
import ProductGallery from "./ProductGallery";
import styles from "./ProductPurchasePanel.module.css";

const STOCK_LABELS = {
  instock: "In stock",
  outofstock: "Out of stock",
  onbackorder: "Available on order",
};

/**
 * Gallery, variation selector and price for the product detail page.
 * Both live in one client component so selecting a variation can switch
 * the gallery image.
 */
export default function ProductPurchasePanel({ product, variations, children }) {
  const variationAttributes = useMemo(
    () => product.attributes.filter((attribute) => attribute.isVariation),
    [product.attributes]
  );
  const isVariable = product.type === "variable" && variationAttributes.length > 0;

  const [selected, setSelected] = useState(() =>
    isVariable ? getDefaultSelection(product, variationAttributes) : {}
  );

  const matchedVariation = isVariable
    ? findMatchingVariation(variations, variationAttributes, selected)
    : null;
  const priceRange = isVariable ? getVariationPriceRange(variations, product.priceRange) : null;
  const sku = matchedVariation?.sku || product.sku;
  const stockStatus = matchedVariation?.stockStatus || product.stockStatus;
  const hasSelection = Object.keys(selected).length > 0;
  const quoteItem = createQuoteItem(product, { variation: matchedVariation, selected });

  // Selecting an option that does not fit the current selection keeps the new
  // option and clears the other choices that no longer match a variation.
  const handleSelect = (attributeName, option) => {
    setSelected((current) => {
      const next = { ...current };

      if (next[attributeName] === option) {
        delete next[attributeName];
        return next;
      }

      next[attributeName] = option;

      variationAttributes.forEach((attribute) => {
        const value = next[attribute.name];
        if (
          attribute.name !== attributeName &&
          value &&
          !isOptionAvailable(variations, variationAttributes, next, attribute.name, value)
        ) {
          delete next[attribute.name];
        }
      });

      return next;
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.galleryColumn}>
        <ProductGallery
          images={product.images}
          name={product.name}
          formula={product.chemical.formula}
          activeImage={matchedVariation?.image}
        />
      </div>

      <div className={styles.infoColumn}>
        {children}

        <div className={styles.priceBlock}>
          {matchedVariation || !isVariable ? (
            <PriceDisplay
              price={matchedVariation ? matchedVariation.price : product.price}
              regularPrice={matchedVariation ? matchedVariation.regularPrice : product.regularPrice}
              onSale={matchedVariation ? matchedVariation.onSale : product.onSale}
              size="lg"
            />
          ) : (
            <PriceDisplay range={priceRange} size="lg" />
          )}
          <p className={styles.taxNote}>{catalogConfig.priceNote}</p>
        </div>

        {isVariable ? (
          <div className={styles.variations}>
            {variationAttributes.map((attribute) => (
              <fieldset key={attribute.name} className={styles.attribute}>
                <legend className={styles.attributeLabel}>
                  {attribute.name}
                  {selected[attribute.name] ? (
                    <span className={styles.attributeValue}>{selected[attribute.name]}</span>
                  ) : null}
                </legend>

                <div className={styles.options}>
                  {attribute.options.map((option) => {
                    const isSelected = selected[attribute.name] === option;
                    const isAvailable = isOptionAvailable(
                      variations,
                      variationAttributes,
                      selected,
                      attribute.name,
                      option
                    );

                    return (
                      <button
                        key={option}
                        type="button"
                        className={cn(
                          styles.option,
                          isSelected && styles.optionSelected,
                          !isAvailable && styles.optionUnavailable
                        )}
                        aria-pressed={isSelected}
                        title={isAvailable ? undefined : "Not available with the current selection"}
                        onClick={() => handleSelect(attribute.name, option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}

            <div className={styles.selectionStatus} aria-live="polite">
              {matchedVariation ? null : (
                <p className={styles.hint}>
                  Select {variationAttributes.map((attribute) => attribute.name.toLowerCase()).join(" and ")} to see the exact price.
                </p>
              )}
              {hasSelection ? (
                <button type="button" className={styles.clear} onClick={() => setSelected({})}>
                  Clear selection
                </button>
              ) : null}
            </div>
          </div>
        ) : null}

        <div className={styles.actions}>
          <GetQuoteButton item={quoteItem} size="lg" fullWidth />
          <AddToQuoteButton
            item={quoteItem}
            label={quoteConfig.labels.addToQuoteList}
            variant="outline"
            size="lg"
            fullWidth
          />
          <p className={styles.actionNote}>{quoteConfig.labels.actionNote}</p>
        </div>

        <dl className={styles.facts}>
          {sku ? (
            <div>
              <dt>Product No.</dt>
              <dd className="mono">{sku}</dd>
            </div>
          ) : null}
          <div>
            <dt>Availability</dt>
            <dd className={cn(styles.stock, styles[stockStatus])}>
              {STOCK_LABELS[stockStatus] || STOCK_LABELS.instock}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}