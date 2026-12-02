import { revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'

/**
 * Called by the CMS (kuberanow-editor) whenever an article or category changes.
 * Expires the cached data so the next visitor sees the new content.
 *
 *   POST /api/revalidate
 *   Header: x-revalidate-secret: <REVALIDATE_SECRET>
 *   Body:   { "collection": "articles" | "categories", "slugs"?: string[] }
 */
export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret || request.headers.get('x-revalidate-secret') !== secret) {
    return Response.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 })
  }

  const body = (await request.json().catch(() => ({}))) as { collection?: string; slugs?: string[] }

  // Category names appear inside article cards too, so a category change refreshes both.
  const tags = body.collection === 'categories' ? ['categories', 'articles'] : ['articles']
  // { expire: 0 } = don't serve the old version at all; the next request fetches fresh data.
  tags.forEach((tag) => revalidateTag(tag, { expire: 0 }))

  return Response.json({ revalidated: true, tags, slugs: body.slugs ?? [], now: Date.now() })
}
