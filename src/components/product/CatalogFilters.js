"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { buildCatalogHref } from "@/lib/catalog-url";
import { startNavigationProgress } from "@/lib/navigation-progress";
import styles from "./CatalogFilters.module.css";

/**
 * Brand and grade filters for listing pages. Changing a filter keeps the
 * sort order and goes back to page 1.
 */
export default function CatalogFilters({ basePath, brands = [], grades = [], filters }) {
  const router = useRouter();
  const hasActiveFilter = Boolean(filters.brand || filters.grade);

  if (brands.length === 0 && grades.length === 0) return null;

  const navigate = (changes) => {
    startNavigationProgress();
    router.push(buildCatalogHref(basePath, { ...filters, ...changes, page: 1 }), { scroll: false });
  };

  return (
    <div className={styles.filters}>
      {brands.length > 0 ? (
        <label className={styles.control}>
          <span className={styles.label}>Brand</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.brand}
              onChange={(event) => navigate({ brand: event.target.value })}
            >
              <option value="">All brands</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.slug}>
                  {brand.name}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} className={styles.icon} />
          </span>
        </label>
      ) : null}

      {grades.length > 0 ? (
        <label className={styles.control}>
          <span className={styles.label}>Grade</span>
          <span className={styles.selectWrap}>
            <select
              className={styles.select}
              value={filters.grade}
              onChange={(event) => navigate({ grade: event.target.value })}
            >
              <option value="">All grades</option>
              {grades.map((grade) => (
                <option key={grade.id} value={grade.slug}>
                  {grade.name}
                </option>
              ))}
            </select>
            <Icon name="chevronDown" size={16} className={styles.icon} />
          </span>
        </label>
      ) : null}

      {hasActiveFilter ? (
        <button type="button" className={styles.clear} onClick={() => navigate({ brand: "", grade: "" })}>
          <Icon name="close" size={14} />
          Clear filters
        </button>
      ) : null}
    </div>
  );
}