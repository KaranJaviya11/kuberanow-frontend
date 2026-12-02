import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { ArticleGrid } from '@/components/ArticleCards'
import { CoverImage } from '@/components/CoverImage'
import { RichText } from '@/components/RichText'
import { SectionTitle } from '@/components/SectionTitle'
import { HeadlineBox, SidebarSkeleton } from '@/components/Sidebar'
import { getArticle, getArticles, imageUrl } from '@/lib/cms'
import { formatDate, readingTime } from '@/lib/format'

type Params = PageProps<'/[category]/[slug]'>['params']

export async function generateMetadata({ params }: PageProps<'/[category]/[slug]'>): Promise<Metadata> {
  const { category, slug } = await params
  const article = await getArticle(category, slug)
  if (!article) return { title: 'Article not found' }
  const image = imageUrl(article.coverImage, 'hero')
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/${category}/${slug}` },
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt ?? undefined,
      images: image ? [{ url: image }] : undefined,
    },
  }
}

async function ArticleContent({ params }: { params: Params }) {
  const { category, slug } = await params
  const article = await getArticle(category, slug)
  if (!article) notFound()

  const minutes = readingTime(article.content?.root)

  return (
    <article className="rounded-xl bg-white p-5 shadow-card md:p-8">
      <Link
        href={`/${article.category?.slug}`}
        className="flex items-center gap-2 text-sm font-semibold text-brand hover:underline"
      >
        <span className="h-4 w-1 rounded-full bg-brand" aria-hidden />
        {article.category?.name}
      </Link>

      <h1 className="mt-4 text-2xl leading-tight font-bold text-ink md:text-[2.1rem]">{article.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">{article.excerpt}</p>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-3 text-sm text-muted">
        {article.authorName && <span className="font-semibold text-ink">{article.authorName}</span>}
        <span>Published On: {formatDate(article.publishedAt)}</span>
        <span aria-hidden>·</span>
        <span>{minutes} min read</span>
      </div>

      <CoverImage
        media={article.coverImage}
        size="hero"
        priority
        sizes="(min-width: 1024px) 880px, 100vw"
        className="mt-6 aspect-[16/9] rounded-xl"
      />

      <RichText root={article.content?.root} className="article-body mt-8" />
    </article>
  )
}

async function RelatedArticles({ params }: { params: Params }) {
  const { category, slug } = await params
  const related = (await getArticles({ category, limit: 5 })).docs.filter((a) => a.slug !== slug).slice(0, 4)
  if (!related.length) return null
  return (
    <section className="rounded-xl bg-white p-5 shadow-card">
      <SectionTitle href={`/${category}`}>More from {related[0].category?.name}</SectionTitle>
      <ArticleGrid articles={related} />
    </section>
  )
}

async function LatestSidebar() {
  const latest = (await getArticles({ limit: 6 })).docs
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-4 lg:self-start">
      <HeadlineBox title="Latest News" href="/" articles={latest} />
    </aside>
  )
}

function ArticleSkeleton() {
  return (
    <div className="rounded-xl bg-white p-8 shadow-card">
      <div className="h-4 w-24 animate-pulse rounded bg-tag" />
      <div className="mt-5 h-9 w-full animate-pulse rounded bg-tag" />
      <div className="mt-3 h-9 w-2/3 animate-pulse rounded bg-tag" />
      <div className="mt-8 aspect-[16/9] animate-pulse rounded-xl bg-tag" />
    </div>
  )
}

export default function ArticlePage({ params }: PageProps<'/[category]/[slug]'>) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-6">
        <Suspense fallback={<ArticleSkeleton />}>
          <ArticleContent params={params} />
        </Suspense>
        <Suspense fallback={null}>
          <RelatedArticles params={params} />
        </Suspense>
      </div>
      <Suspense fallback={<SidebarSkeleton />}>
        <LatestSidebar />
      </Suspense>
    </div>
  )
}
