/**
 * Data layer: every read from the Payload CMS REST API goes through here.
 *
 * Results are cached by Next.js ('use cache') and tagged 'articles' / 'categories'.
 * When an editor publishes in the CMS, the CMS calls /api/revalidate, which expires
 * those tags, so the next visitor gets fresh content.
 */
import { cacheLife, cacheTag } from 'next/cache'

import type { Article, ArticleCard, Category, Paginated } from './types'

export { articleHref, imageUrl } from './urls'

const CMS_URL = (process.env.CMS_URL || 'http://localhost:3000').replace(/\/$/, '')

const CARD_FIELDS = ['title', 'slug', 'excerpt', 'coverImage', 'category', 'publishedAt', 'authorName', 'featured']

const emptyPage = <T>(): Paginated<T> => ({ docs: [], hasNextPage: false, page: 1, totalDocs: 0 })

/** Builds Payload's bracket-style query string, e.g. where[category.slug][equals]=market */
const query = (params: Record<string, string | number | boolean | undefined>) =>
  Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join('&')

async function cmsGet<T>(path: string): Promise<T> {
  const res = await fetch(`${CMS_URL}/api${path}`, { headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`CMS request failed (${res.status}): ${path}`)
  return res.json() as Promise<T>
}

// ---------------------------------------------------------------------------

export async function getCategories(): Promise<Category[]> {
  'use cache'
  cacheTag('categories')
  cacheLife('hours')
  try {
    const data = await cmsGet<Paginated<Category>>(`/categories?${query({ limit: 50, sort: 'order', depth: 0 })}`)
    return data.docs
  } catch (err) {
    console.error(err)
    cacheLife('seconds') // CMS unreachable: don't keep the empty result for long
    return []
  }
}

export async function getCategory(slug: string): Promise<Category | null> {
  const categories = await getCategories()
  return categories.find((c) => c.slug === slug) ?? null
}

type ArticleQuery = {
  page?: number
  limit?: number
  category?: string
  featured?: boolean
  excludeIds?: number[]
}

export async function getArticles({ page = 1, limit = 8, category, featured, excludeIds = [] }: ArticleQuery = {}) {
  'use cache'
  cacheTag('articles')
  cacheLife('hours')

  const params: Record<string, string | number | boolean | undefined> = {
    page,
    limit,
    depth: 1,
    sort: '-publishedAt',
    'where[_status][equals]': 'published',
    'where[category.slug][equals]': category,
    'where[featured][equals]': featured === undefined ? undefined : String(featured),
    'where[id][not_in]': excludeIds.length ? excludeIds.join(',') : undefined,
  }
  CARD_FIELDS.forEach((f) => (params[`select[${f}]`] = true))

  try {
    return await cmsGet<Paginated<ArticleCard>>(`/articles?${query(params)}`)
  } catch (err) {
    console.error(err)
    cacheLife('seconds')
    return emptyPage<ArticleCard>()
  }
}

export async function getArticle(categorySlug: string, slug: string): Promise<Article | null> {
  'use cache'
  cacheTag('articles')
  cacheLife('hours')
  try {
    const data = await cmsGet<Paginated<Article>>(
      `/articles?${query({
        limit: 1,
        depth: 2,
        'where[slug][equals]': slug,
        'where[_status][equals]': 'published',
      })}`,
    )
    const article = data.docs[0]
    // The URL's category must match the article's category.
    if (!article || article.category?.slug !== categorySlug) return null
    return article
  } catch (err) {
    console.error(err)
    cacheLife('seconds')
    return null
  }
}
