import BrandStrip from "@/components/home/BrandStrip";
import CategoryGrid from "@/components/home/CategoryGrid";
import CtaSection from "@/components/home/CtaSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import Hero from "@/components/home/Hero";
import LatestPosts from "@/components/home/LatestPosts";
import ServedSection from "@/components/home/ServedSection";
import StepsSection from "@/components/home/StepsSection";
import ProductGrid from "@/components/product/ProductGrid";
import JsonLd from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeConfig } from "@/config/home";
import { siteConfig } from "@/config/site";
import {
  getBrands,
  getCategories,
  getFeaturedProducts,
  getProductCount,
  getTopLevelCategories,
} from "@/lib/products";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getPosts } from "@/lib/wordpress";
import styles from "./page.module.css";

export const revalidate = 3600;

export const metadata = {
  ...buildMetadata({ description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
};

function buildStats({ productCount, categoryCount, brandCount }) {
  return [
    { value: productCount, label: "Products" },
    { value: categoryCount, label: "Categories" },
    { value: brandCount, label: "Brands" },
  ]
    .filter((stat) => stat.value > 0)
    .map((stat) => ({ ...stat, value: stat.value.toLocaleString("en-IN") }))
    .concat(homeConfig.hero.extraStat);
}

export default async function HomePage() {
  const [
    topCategories,
    allCategories,
    brands,
    featuredProducts,
    productCount,
    { posts },
  ] = await Promise.all([
    getTopLevelCategories(),
    getCategories(),
    getBrands(),
    getFeaturedProducts(homeConfig.featured.count),
    getProductCount(),
    getPosts({ perPage: 3 }),
  ]);

  const stats = buildStats({
    productCount,
    categoryCount: allCategories.length,
    brandCount: brands.length,
  });

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />

      <Hero stats={stats} />
      <BrandStrip brands={brands} />
      <CategoryGrid categories={topCategories} />

      {featuredProducts.length > 0 ? (
        <section className={styles.featured} aria-labelledby="featured-title">
          <Container>
            <SectionHeading
              eyebrow={homeConfig.featured.eyebrow}
              title={
                <span id="featured-title">{homeConfig.featured.title}</span>
              }
              description={homeConfig.featured.description}
              action={{ label: "View all products", href: "/products" }}
            />
            <ProductGrid products={featuredProducts} />
          </Container>
        </section>
      ) : null}

      <ServedSection />
      <FeaturesSection />
      <StepsSection />
      <LatestPosts posts={posts} />
      <CtaSection />
    </>
  );
}
