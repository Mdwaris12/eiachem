import Image from "next/image";
import Link from "next/link";
import AddToQuoteButton from "@/components/quote/AddToQuoteButton";
import Button from "@/components/ui/Button";
import { catalogConfig } from "@/config/catalog";
import { quoteConfig } from "@/config/quote";
import { createQuoteItem } from "@/lib/quote-items";
import Formula from "./Formula";
import PriceDisplay from "./PriceDisplay";
import ProductImagePlaceholder from "./ProductImagePlaceholder";
import styles from "./ProductCard.module.css";

function findAttributeOptions(product, names) {
  const attribute = product.attributes.find((item) => names.includes(item.name.toLowerCase()));
  return attribute ? attribute.options : [];
}

export default function ProductCard({ product, priority = false }) {
  const image = product.images[0];
  const brand = product.brands[0];
  const grades = findAttributeOptions(product, catalogConfig.gradeAttributeNames);
  const { casNumber, formula } = product.chemical;

  return (
    <article className={styles.card}>
      <Link href={product.path} className={styles.media} tabIndex={-1} aria-hidden="true">
        {image ? (
          <Image
            src={image.src}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={styles.image}
            priority={priority}
          />
        ) : (
          <ProductImagePlaceholder formula={formula} />
        )}
        {product.onSale ? <span className={styles.badge}>Sale</span> : null}
      </Link>

      <div className={styles.body}>
        {brand ? <p className={styles.brand}>{brand.name}</p> : null}

        <h3 className={styles.title}>
          <Link href={product.path} className={styles.titleLink}>
            {product.name}
          </Link>
        </h3>

        {casNumber || formula ? (
          <dl className={styles.meta}>
            {casNumber ? (
              <div>
                <dt>CAS</dt>
                <dd>{casNumber}</dd>
              </div>
            ) : null}
            {formula ? (
              <div>
                <dt>Formula</dt>
                <dd>
                  <Formula value={formula} />
                </dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {grades.length > 0 ? (
          <ul className={styles.grades} aria-label="Available grades">
            {grades.slice(0, 4).map((grade) => (
              <li key={grade}>{grade}</li>
            ))}
            {grades.length > 4 ? <li>+{grades.length - 4}</li> : null}
          </ul>
        ) : null}

        <div className={styles.footer}>
          <PriceDisplay
            price={product.price}
            regularPrice={product.regularPrice}
            onSale={product.onSale}
            range={product.priceRange}
            size="sm"
          />
          <div className={styles.actions}>
            <Button href={product.path} variant="outline" size="sm" tabIndex={-1}>
              {quoteConfig.labels.viewDetails}
            </Button>
            <AddToQuoteButton item={createQuoteItem(product)} />
          </div>
        </div>
      </div>
    </article>
  );
}