'use client'

import { useState } from 'react'

import type { ArticleCard, Paginated } from '@/lib/types'

import { ArticleGrid } from './ArticleCards'

type Props = {
  /** Page number to load first (the server already rendered the pages before it). */
  startPage: number
  limit: number
  category?: string
  excludeIds?: number[]
}

/** "Load More" button: fetches the next page from /api/articles and appends the cards. */
export function LoadMore({ startPage, limit, category, excludeIds = [] }: Props) {
  const [articles, setArticles] = useState<ArticleCard[]>([])
  const [page, setPage] = useState(startPage)
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function load() {
    setLoading(true)
    setError(false)
    try {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) })
      if (category) params.set('category', category)
      if (excludeIds.length) params.set('exclude', excludeIds.join(','))
      const res = await fetch(`/api/articles?${params}`)
      if (!res.ok) throw new Error(String(res.status))
      const data: Paginated<ArticleCard> = await res.json()
      setArticles((prev) => [...prev, ...data.docs])
      setPage((p) => p + 1)
      if (!data.hasNextPage) setDone(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {articles.length > 0 && (
        <div className="mt-7">
          <ArticleGrid articles={articles} />
        </div>
      )}
      {!done && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="rounded-md bg-brand px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
          >
            {loading ? 'Loading…' : 'Load More ›'}
          </button>
          {error && <p className="text-sm text-red-600">Could not load more articles. Please try again.</p>}
        </div>
      )}
      {done && <p className="mt-8 text-center text-sm text-muted">You&apos;re all caught up.</p>}
    </>
  )
}
