import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import Icon from "./Icon";
import styles from "./Breadcrumbs.module.css";

/**
 * Breadcrumb trail with BreadcrumbList structured data.
 * The last item is the current page and is not linked.
 */
export default function Breadcrumbs({ items, tone = "dark", className }) {
  const trail = [{ label: "Home", href: "/" }, ...items];

  return (
    <>
      <nav aria-label="Breadcrumb" className={cn(styles.breadcrumbs, styles[tone], className)}>
        <ol className={styles.list}>
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;

            return (
              <li key={`${item.label}-${index}`} className={styles.item}>
                {isLast || !item.href ? (
                  <span aria-current={isLast ? "page" : undefined} className={styles.current}>
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                )}
                {isLast ? null : <Icon name="chevronRight" size={14} className={styles.separator} />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
