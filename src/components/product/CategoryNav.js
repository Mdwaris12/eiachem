import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./CategoryNav.module.css";

/**
 * Category list for catalog pages. Sub-categories are shown under their
 * parent. On small screens it becomes a horizontal scrolling strip.
 */
export default function CategoryNav({ categories, activeSlug }) {
  const topLevel = categories.filter((category) => category.parentId === 0);
  const childrenOf = (parentId) => categories.filter((category) => category.parentId === parentId);

  const renderLink = (category, isChild = false) => {
    const isActive = category.slug === activeSlug;

    return (
      <Link
        href={category.path}
        className={cn(styles.link, isChild && styles.child, isActive && styles.active)}
        aria-current={isActive ? "page" : undefined}
      >
        <span className={styles.name}>{category.name}</span>
        <span className={styles.count}>{category.count}</span>
      </Link>
    );
  };

  return (
    <nav className={styles.nav} aria-label="Product categories">
      <h2 className={styles.heading}>Categories</h2>
      <ul className={styles.list}>
        <li>
          <Link
            href="/products"
            className={cn(styles.link, !activeSlug && styles.active)}
            aria-current={!activeSlug ? "page" : undefined}
          >
            <span className={styles.name}>All Chemicals</span>
          </Link>
        </li>

        {topLevel.map((category) => {
          const children = childrenOf(category.id);

          return (
            <li key={category.id}>
              {renderLink(category)}
              {children.length > 0 ? (
                <ul className={styles.subList}>
                  {children.map((child) => (
                    <li key={child.id}>{renderLink(child, true)}</li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
