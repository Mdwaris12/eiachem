/** @type {import('next').NextConfig} */

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://eiachem.com");
const wordpressUrl = new URL(process.env.WP_URL || "https://cms.eiachem.com");

/**
 * Returns the www or non-www version of a host, whichever is not the main one.
 * Used to redirect the duplicate host to the main domain.
 */
function getAlternateHost(host) {
  return host.startsWith("www.") ? host.slice(4) : `www.${host}`;
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,

  images: {
    formats: ["image/avif", "image/webp"],
    // Allows a local WordPress install (localhost) during development only.
    dangerouslyAllowLocalIP: process.env.NODE_ENV !== "production",
    remotePatterns: [
      {
        protocol: wordpressUrl.protocol.replace(":", ""),
        hostname: wordpressUrl.hostname,
        pathname: "/wp-content/uploads/**",
      },
    ],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: getAlternateHost(siteUrl.host) }],
        destination: `${siteUrl.origin}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;