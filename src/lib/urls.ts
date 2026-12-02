import type { ArticleCard, Media } from './types'

// Safe to import from both server and client components (no server-only code here).

/** Picks one of the sizes the CMS generated (thumbnail 400w, card 768w, hero 1600w). */
export function imageUrl(media: Media | null | undefined, size: 'thumbnail' | 'card' | 'hero' = 'card') {
  if (!media || typeof media !== 'object') return null
  return media.sizes?.[size]?.url || media.url || null
}

export const articleHref = (a: Pick<ArticleCard, 'slug' | 'category'>) => `/${a.category?.slug ?? 'news'}/${a.slug}`
