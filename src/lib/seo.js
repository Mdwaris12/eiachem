import { siteConfig } from "@/config/site";
import { truncate } from "./format";

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/**
 * Builds page metadata with a self-referencing canonical URL.
 *
 * Every page must pass its own `path`. Open Graph values are repeated in
 * full because Next.js replaces (not merges) the parent openGraph object.
 */
export function buildMetadata({
  title,
  description,
  path,
  images,
  type = "website",
  noIndex = false,
}) {
  const metaDescription = truncate(description || siteConfig.description, 160);
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;
  const ogImages =
    images && images.length > 0
      ? images
      : [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }];

  return {
    title,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      title: fullTitle,
      description: metaDescription,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: ogImages.map((image) => image.url),
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
