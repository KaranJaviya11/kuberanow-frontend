import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { ArticleGrid } from '@/components/ArticleCards'
import { LoadMore } from '@/components/LoadMore'
import { SectionTitle } from '@/components/SectionTitle'
import { Sidebar, SidebarSkeleton } from '@/components/Sidebar'
import { getArticles, getCategory } from '@/lib/cms'

const PAGE_SIZE = 12

export async function generateMetadata({ params }: PageProps<'/[category]'>): Promise<Metadata> {
  const { category } = await params
  const data = await getCategory(category)
  if (!data) return { title: 'Not found' }
  return { title: `${data.name} News`, description: data.description ?? undefined }
}

async function CategoryContent({ params }: { params: PageProps<'/[category]'>['params'] }) {
  const { category: slug } = await params
  const category = await getCategory(slug)
  if (!category) notFound()

  const articles = await getArticles({ category: slug, limit: PAGE_SIZE })

  return (
    <section className="rounded-xl bg-white p-5 shadow-card">
      <SectionTitle as="h1">{category.name}</SectionTitle>
      {category.description && <p className="-mt-2 mb-6 text-muted">{category.description}</p>}
      {articles.docs.length ? (
        <>
          <ArticleGrid articles={articles.docs} />
          {articles.hasNextPage && <LoadMore startPage={2} limit={PAGE_SIZE} category={slug} />}
        </>
      ) : (
        <p className="py-10 text-center text-muted">No articles in this category yet.</p>
      )}
    </section>
  )
}

export default function CategoryPage({ params }: PageProps<'/[category]'>) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Suspense fallback={<div className="h-[40rem] animate-pulse rounded-xl bg-white shadow-card" />}>
        <CategoryContent params={params} />
      </Suspense>
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>
    </div>
  )
}
