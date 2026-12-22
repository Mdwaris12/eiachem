import { getSearchIndex } from "@/lib/search";

// The index is rebuilt at most once an hour, or sooner when products change.
export const revalidate = 3600;

export async function GET() {
  const index = await getSearchIndex();

  return Response.json(index, {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}