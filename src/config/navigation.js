/**
 * Static navigation links.
 *
 * Product categories are loaded from WooCommerce and added to the
 * "Products" menu automatically, so they are not listed here.
 */

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products", showCategories: true },
  { label: "Brands", href: "/brands" },
  { label: "Industries", href: "/industries" },
  { label: "SDS Library", href: "/sds-library" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Quality & Certifications", href: "/quality-certifications" },
      { label: "Industries", href: "/industries" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Brands", href: "/brands" },
      { label: "SDS Library", href: "/sds-library" },
      { label: "FAQ", href: "/faq" },
      { label: "Quote List", href: "/quote" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];
