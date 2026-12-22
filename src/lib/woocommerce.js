import "server-only";

/**
 * Low-level WooCommerce REST API client.
 * Runs only on the server so API keys never reach the browser.
 */

const WP_URL = (process.env.WP_URL || "").replace(/\/+$/, "");
const CONSUMER_KEY = process.env.WC_CONSUMER_KEY || "";
const CONSUMER_SECRET = process.env.WC_CONSUMER_SECRET || "";

export const DEFAULT_REVALIDATE_SECONDS = 3600;
const MAX_PER_PAGE = 100;

export class WooCommerceError extends Error {
  constructor(message, status, endpoint) {
    super(message);
    this.name = "WooCommerceError";
    this.status = status;
    this.endpoint = endpoint;
  }
}

export function isWooCommerceConfigured() {
  return Boolean(WP_URL && CONSUMER_KEY && CONSUMER_SECRET);
}

function buildUrl(endpoint, params = {}) {
  const url = new URL(`${WP_URL}/wp-json/wc/v3/${endpoint.replace(/^\/+/, "")}`);

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    url.searchParams.set(key, Array.isArray(value) ? value.join(",") : String(value));
  });

  // Query string authentication works on hosts that strip the Authorization
  // header (common on shared hosting). WooCommerce requires HTTPS for this.
  url.searchParams.set("consumer_key", CONSUMER_KEY);
  url.searchParams.set("consumer_secret", CONSUMER_SECRET);

  return url;
}

/**
 * Fetches one page from the WooCommerce REST API.
 * Results are cached and refreshed every `revalidate` seconds, or earlier
 * when one of the cache `tags` is revalidated.
 */
export async function wcFetch(
  endpoint,
  { params = {}, revalidate = DEFAULT_REVALIDATE_SECONDS, tags = [] } = {}
) {
  if (!isWooCommerceConfigured()) {
    throw new WooCommerceError(
      "WooCommerce is not configured. Set WP_URL, WC_CONSUMER_KEY and WC_CONSUMER_SECRET in .env.local.",
      500,
      endpoint
    );
  }

  const response = await fetch(buildUrl(endpoint, params), {
    headers: { Accept: "application/json" },
    next: { revalidate, tags: ["woocommerce", ...tags] },
  });

  if (!response.ok) {
    let message = `WooCommerce request to "${endpoint}" failed with status ${response.status}.`;

    try {
      const body = await response.json();
      if (body?.message) message = `${message} ${body.message}`;
    } catch {
      // The error body was not JSON. Keep the default message.
    }

    throw new WooCommerceError(message, response.status, endpoint);
  }

  return {
    data: await response.json(),
    total: Number(response.headers.get("x-wp-total") || 0),
    totalPages: Number(response.headers.get("x-wp-totalpages") || 0),
  };
}

/**
 * Fetches every page of a collection endpoint and returns one flat array.
 */
export async function wcFetchAll(endpoint, options = {}) {
  const firstPage = await wcFetch(endpoint, {
    ...options,
    params: { ...options.params, per_page: MAX_PER_PAGE, page: 1 },
  });

  if (firstPage.totalPages <= 1) return firstPage.data;

  const remainingPages = await Promise.all(
    Array.from({ length: firstPage.totalPages - 1 }, (_, index) =>
      wcFetch(endpoint, {
        ...options,
        params: { ...options.params, per_page: MAX_PER_PAGE, page: index + 2 },
      })
    )
  );

  return [firstPage.data, ...remainingPages.map((page) => page.data)].flat();
}
