import Link from "next/link";
import { notFound } from "next/navigation";
import CtaSection from "@/components/home/CtaSection";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { industries } from "@/config/industries";
import { getTopLevelCategories } from "@/lib/products";
import { buildMetadata } from "@/lib/seo";
import styles from "./page.module.css";

export const revalidate = 3600;
export const dynamicParams = false;

function getIndustry(slug) {
  return industries.find((industry) => industry.slug === slug) || null;
}

function getDescription(industry) {
  return `${industry.summary} Browse the catalog or send us your list for a quote.`;
}

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return buildMetadata({
    title: `Chemicals for ${industry.name}`,
    description: getDescription(industry),
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({ params }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const categories = await getTopLevelCategories();
  const otherIndustries = industries.filter((item) => item.slug !== industry.slug);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={`Chemicals for ${industry.name}`}
        description={industry.summary}
        breadcrumbs={[{ label: "Industries", href: "/industries" }, { label: industry.name }]}
      />

      <section className={styles.section}>
        <Container className={styles.grid}>
          <div>
            <SectionHeading eyebrow="Applications" title="What these labs use chemicals for" />
            <ul className={styles.applications}>
              {(industry.applications || []).map((application) => (
                <li key={application}>
                  <Icon name="checkCircle" size={22} />
                  <span>{application}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className={styles.aside}>
            <h2 className={styles.asideTitle}>Other industries</h2>
            <ul className={styles.otherList}>
              {otherIndustries.map((item) => (
                <li key={item.slug}>
                  <Link href={`/industries/${item.slug}`}>
                    {item.name}
                    <Icon name="chevronRight" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      {categories.length > 0 ? (
        <section className={styles.categories} aria-labelledby="industry-categories">
          <Container>
            <SectionHeading
              eyebrow="Browse"
              title={<span id="industry-categories">Product categories</span>}
              action={{ label: "View all products", href: "/products" }}
            />
            <ul className={styles.categoryList}>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={category.path} className={styles.categoryLink}>
                    <span>{category.name}</span>
                    <span className={styles.categoryCount}>{category.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CtaSection />
    </>
  );
}