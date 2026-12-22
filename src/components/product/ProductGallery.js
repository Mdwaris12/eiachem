"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import ProductImagePlaceholder from "./ProductImagePlaceholder";
import styles from "./ProductGallery.module.css";

/**
 * Product image gallery with thumbnails.
 * `activeImage` (from the selected variation) overrides the main image.
 */
export default function ProductGallery({ images, name, formula, activeImage }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const mainImage = activeImage || images[selectedIndex];

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        {mainImage ? (
          <Image
            key={mainImage.src}
            src={mainImage.src}
            alt={mainImage.alt || name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={styles.image}
            priority
          />
        ) : (
          <ProductImagePlaceholder formula={formula} />
        )}
      </div>

      {images.length > 1 ? (
        <ul className={styles.thumbs} aria-label="Product images">
          {images.map((image, index) => {
            const isActive = !activeImage && index === selectedIndex;

            return (
              <li key={image.id || image.src}>
                <button
                  type="button"
                  className={cn(styles.thumb, isActive && styles.active)}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-pressed={isActive}
                >
                  <Image src={image.src} alt="" fill sizes="80px" className={styles.thumbImage} />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
