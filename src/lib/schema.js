import { catalogConfig } from "@/config/catalog";
import { siteConfig } from "@/config/site";
import { formatAddress } from "./contact";
import { stripHtml, truncate } from "./format";
import { absoluteUrl } from "./seo";

/**
 * JSON-LD structured data builders.
 * Rendered with the <JsonLd> component so Google can show rich results.
 */

const AVAILABILITY = {
  instock: "https://schema.org/InStock",
  outofstock: "https://schema.org/OutOfStock",
  onbackorder: "https://schema.org/BackOrder",
};

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

function buildOffers(product, variations) {
  const url = absoluteUrl(product.path);
  const availability = AVAILABILITY[product.stockStatus] || AVAILABILITY.instock;
  const seller = { "@type": "Organization", name: siteConfig.name };

  if (product.type === "variable") {
    const prices = variations.map((variation) => variation.price).filter((price) => price !== null);
    const low = prices.length > 0 ? Math.min(...prices) : product.priceRange?.min;
    const high = prices.length > 0 ? Math.max(...prices) : product.priceRange?.max;

    if (low === null || low === undefined) return null;

    return {
      "@type": "AggregateOffer",
      priceCurrency: catalogConfig.currency,
      lowPrice: low,
      highPrice: high ?? low,
      offerCount: variations.length || undefined,
      availability,
      url,
      seller,
    };
  }

  if (product.price === null) return null;

  return {
    "@type": "Offer",
    priceCurrency: catalogConfig.currency,
    price: product.price,
    availability,
    itemCondition: "https://schema.org/NewCondition",
    url,
    seller,
  };
}

export function productSchema(product, variations = []) {
  const { chemical } = product;
  const properties = [
    ["CAS Number", chemical.casNumber],
    ["Molecular Formula", chemical.formula],
    ["Molecular Weight", chemical.molecularWeight],
    ["Purity", chemical.purity],
    ["HSN Code", chemical.hsnCode],
  ]
    .filter(([, value]) => Boolean(value))
    .map(([name, value]) => ({ "@type": "PropertyValue", name, value }));

  const description = truncate(
    stripHtml(product.shortDescription || product.description) || product.name,
    5000
  );
  const offers = buildOffers(product, variations);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description,
    url: absoluteUrl(product.path),
    ...(product.sku ? { sku: product.sku } : {}),
    ...(product.images.length > 0 ? { image: product.images.map((image) => image.src) } : {}),
    ...(product.brands[0] ? { brand: { "@type": "Brand", name: product.brands[0].name } } : {}),
    ...(product.categories[0] ? { category: product.categories[0].name } : {}),
    ...(properties.length > 0 ? { additionalProperty: properties } : {}),
    ...(offers ? { offers } : {}),
  };
}

export function organizationSchema() {
  const { contact, social } = siteConfig;
  const sameAs = Object.values(social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: formatAddress({ street: contact.address.street, locality: contact.address.locality }),
      addressLocality: contact.address.city,
      addressRegion: contact.address.region,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.countryCode,
    },
    contactPoint: contact.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.number,
      contactType: phone.label.toLowerCase() === "sales" ? "sales" : "customer service",
      areaServed: contact.address.countryCode,
      availableLanguage: ["English", "Hindi"],
    })),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}