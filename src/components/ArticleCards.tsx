import Link from 'next/link'

import { articleHref } from '@/lib/urls'
import { formatDate } from '@/lib/format'
import type { ArticleCard } from '@/lib/types'

import { CoverImage } from './CoverImage'

export function CategoryTag({ name }: { name?: string }) {
  if (!name) return null
  return (
    <span className="inline-block w-fit self-start rounded-full bg-tag px-2.5 py-0.5 text-xs font-medium text-tag-text">{name}</span>
  )
}

/** Large block at the top of the home page: image left, text right. */
export function FeaturedArticle({ article }: { article: ArticleCard }) {
  return (
    <Link href={articleHref(article)} className="group grid gap-5 md:grid-cols-2">
      <CoverImage
        media={article.coverImage}
        size="hero"
        priority
        sizes="(min-width: 1024px) 480px, 100vw"
        className="aspect-[16/9] rounded-xl"
      />
      <div className="flex flex-col gap-3">
        <CategoryTag name={article.category?.name} />
        <h2 className="text-2xl leading-snug font-bold text-ink group-hover:text-brand md:text-[1.7rem]">
          {article.title}
        </h2>
        <p className="line-clamp-4 text-[0.95rem] leading-relaxed text-muted">{article.excerpt}</p>
        <p className="mt-auto text-xs text-muted">
          {article.authorName && <span className="font-medium text-ink">{article.authorName} · </span>}
          {formatDate(article.publishedAt)}
        </p>
      </div>
    </Link>
  )
}

/** Small horizontal card: thumbnail left, title right. */
export function CompactArticle({ article }: { article: ArticleCard }) {
  return (
    <Link href={articleHref(article)} className="group flex gap-4">
      <CoverImage
        media={article.coverImage}
        size="thumbnail"
        sizes="170px"
        className="aspect-[4/3] w-36 shrink-0 rounded-lg sm:w-40"
      />
      <div className="flex flex-col gap-2">
        <CategoryTag name={article.category?.name} />
        <h3 className="line-clamp-3 leading-snug font-semibold text-ink group-hover:text-brand">{article.title}</h3>
      </div>
    </Link>
  )
}

/** Grid card: image on top, tag, title. */
export function GridArticle({ article }: { article: ArticleCard }) {
  return (
    <Link href={articleHref(article)} className="group flex flex-col gap-2.5">
      <CoverImage
        media={article.coverImage}
        size="card"
        sizes="(min-width: 1024px) 220px, (min-width: 640px) 45vw, 100vw"
        className="aspect-[16/9] rounded-lg"
      />
      <div>
        <CategoryTag name={article.category?.name} />
      </div>
      <h3 className="line-clamp-3 leading-snug font-semibold text-ink group-hover:text-brand">{article.title}</h3>
    </Link>
  )
}

export function ArticleGrid({ articles }: { articles: ArticleCard[] }) {
  return (
    <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
      {articles.map((a) => (
        <GridArticle key={a.id} article={a} />
      ))}
    </div>
  )
}
