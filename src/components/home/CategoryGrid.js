import Link from "next/link";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeConfig } from "@/config/home";
import styles from "./CategoryGrid.module.css";

const SMALL_WORDS = new Set(["and", "of", "the", "for", "&"]);

/**
 * Builds a two-letter "element symbol" from a category name,
 * for example "Acids" becomes "Ac" and "Reagents & Salts" becomes "Rs".
 */
function getSymbol(name) {
  const words = name
    .split(/[\s&/-]+/)
    .filter((word) => word.length > 0 && !SMALL_WORDS.has(word.toLowerCase()));

  if (words.length >= 2) return `${words[0][0].toUpperCase()}${words[1][0].toLowerCase()}`;
  const word = words[0] || name;
  return `${word[0].toUpperCase()}${(word[1] || "").toLowerCase()}`;
}

/**
 * Category tiles styled like the periodic table.
 */
export default function CategoryGrid({ categories }) {
  if (categories.length === 0) return null;

  const { categories: content } = homeConfig;

  return (
    <section className={styles.section} aria-labelledby="categories-title">
      <Container>
        <SectionHeading
          eyebrow={content.eyebrow}
          title={<span id="categories-title">{content.title}</span>}
          description={content.description}
          action={{ label: "View all products", href: "/products" }}
        />

        <ul className={styles.grid}>
          {categories.map((category, index) => (
            <Reveal as="li" key={category.id} delay={(index % 6) * 60}>
              <Link
                href={category.path}
                className={styles.tile}
                data-tone={index % 3 === 1 ? "leaf" : "aqua"}
              >
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.count}>{category.count}</span>
                <span className={styles.symbol} aria-hidden="true">
                  {getSymbol(category.name)}
                </span>
                <span className={styles.name}>{category.name}</span>
                <span className={styles.footer}>
                  {category.count} {category.count === 1 ? "product" : "products"}
                  <Icon name="arrowRight" size={16} className={styles.arrow} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
