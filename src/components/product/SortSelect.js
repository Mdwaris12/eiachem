"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { SORT_OPTIONS } from "@/config/catalog";
import { buildCatalogHref } from "@/lib/catalog-url";
import { startNavigationProgress } from "@/lib/navigation-progress";
import styles from "./SortSelect.module.css";

/**
 * Sort dropdown. Keeps the active filters and goes back to page 1.
 */
export default function SortSelect({ basePath, value, filters = {} }) {
  const router = useRouter();

  const handleChange = (event) => {
    startNavigationProgress();
    router.push(buildCatalogHref(basePath, { ...filters, sort: event.target.value, page: 1 }), {
      scroll: false,
    });
  };

  return (
    <label className={styles.wrapper}>
      <span className={styles.label}>Sort by</span>
      <span className={styles.control}>
        <select className={styles.select} value={value} onChange={handleChange}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={16} className={styles.icon} />
      </span>
    </label>
  );
}