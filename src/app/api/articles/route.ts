import type { NextRequest } from 'next/server'

import { getArticles } from '@/lib/cms'

/** Used by the "Load More" button: GET /api/articles?page=2&limit=8&category=market&exclude=1,2,3 */
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams
  const page = Math.max(1, Number(sp.get('page')) || 1)
  const limit = Math.min(24, Math.max(1, Number(sp.get('limit')) || 8))
  const category = sp.get('category') || undefined
  const excludeIds = (sp.get('exclude') || '')
    .split(',')
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0)

  const data = await getArticles({ page, limit, category, excludeIds })
  return Response.json(data)
}
