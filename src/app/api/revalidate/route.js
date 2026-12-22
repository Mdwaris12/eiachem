import { revalidateTag } from "next/cache";

/**
 * Webhook called by WordPress whenever a product, category, brand, post or
 * page is saved, so the website shows the change straight away instead of
 * waiting for the hourly refresh.
 *
 * Request: POST /api/revalidate with header "x-revalidate-secret" and a JSON
 * body such as { "type": "product", "slug": "ethanol-absolute" }.
 */

const TAGS_BY_TYPE = {
  product: ["woocommerce"],
  category: ["woocommerce"],
  brand: ["woocommerce"],
  post: ["posts", "wordpress"],
  page: ["pages", "wordpress"],
  all: ["woocommerce", "wordpress"],
};

export async function POST(request) {
  const secret = process.env.REVALIDATE_SECRET;

  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ revalidated: false, message: "Invalid secret." }, { status: 401 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    // An empty body refreshes everything.
  }

  const type = TAGS_BY_TYPE[body.type] ? body.type : "all";
  const tags = [...TAGS_BY_TYPE[type]];

  if (type === "product" && body.slug) tags.push(`product-${body.slug}`);
  if (type === "post" && body.slug) tags.push(`post-${body.slug}`);
  if (type === "page" && body.slug) tags.push(`page-${body.slug}`);

  // "expire: 0" makes the next visitor get fresh data immediately.
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }));

  return Response.json({ revalidated: true, type, tags, now: Date.now() });
}