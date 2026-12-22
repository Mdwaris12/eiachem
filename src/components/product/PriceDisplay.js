import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import styles from "./PriceDisplay.module.css";

/**
 * Shows a single price, a sale price with the regular price struck through,
 * or a price range for variable products.
 */
export default function PriceDisplay({
  price,
  regularPrice,
  onSale = false,
  range,
  size = "md",
  className,
}) {
  const classes = cn(styles.price, styles[size], className);

  if (range && range.min !== null && range.max !== null && range.min !== range.max) {
    return (
      <p className={classes}>
        <span className={styles.current}>{formatPrice(range.min)}</span>
        <span className={styles.separator} aria-label="to">
          &ndash;
        </span>
        <span className={styles.current}>{formatPrice(range.max)}</span>
      </p>
    );
  }

  const amount = range?.min ?? price;

  if (amount === null || amount === undefined) {
    return <p className={cn(classes, styles.onRequest)}>Price on request</p>;
  }

  const showRegular = onSale && regularPrice !== null && regularPrice > amount;

  return (
    <p className={classes}>
      {showRegular ? (
        <del className={styles.regular}>
          <span className="visually-hidden">Original price: </span>
          {formatPrice(regularPrice)}
        </del>
      ) : null}
      <span className={styles.current}>
        {showRegular ? <span className="visually-hidden">Sale price: </span> : null}
        {formatPrice(amount)}
      </span>
    </p>
  );
}
