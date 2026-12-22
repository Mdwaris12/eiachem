import { siteConfig } from "@/config/site";

/**
 * robots.txt. Search results, the quote list and API routes are blocked
 * because they are personal or duplicate pages.
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/search", "/quote"],
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}