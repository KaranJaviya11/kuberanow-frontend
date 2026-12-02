import { Suspense } from 'react'

import { ArticleGrid, CompactArticle, FeaturedArticle } from '@/components/ArticleCards'
import { LoadMore } from '@/components/LoadMore'
import { SectionTitle } from '@/components/SectionTitle'
import { Sidebar, SidebarSkeleton } from '@/components/Sidebar'
import { getArticles } from '@/lib/cms'

const GRID_SIZE = 8

async function HomeContent() {
  // Top block: articles marked "Featured" in the CMS, topped up with the latest ones.
  const featured = (await getArticles({ featured: true, limit: 3 })).docs
  const topUp =
    featured.length < 3
      ? (await getArticles({ limit: 3 - featured.length, excludeIds: featured.map((a) => a.id) })).docs
      : []
  const [main, ...secondary] = [...featured, ...topUp]
  const topIds = [main, ...secondary].filter(Boolean).map((a) => a.id)

  const latest = await getArticles({ limit: GRID_SIZE, excludeIds: topIds })

  if (!main) {
    return (
      <div className="rounded-xl bg-white p-10 text-center shadow-card">
        <h1 className="text-xl font-semibold">No articles published yet</h1>
        <p className="mt-2 text-muted">Publish an article in the CMS and it will appear here within seconds.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-xl bg-white p-5 shadow-card">
        <h1 className="sr-only">Latest business news</h1>
        <FeaturedArticle article={main} />
        {secondary.length > 0 && (
          <div className="mt-6 grid gap-5 border-t border-line pt-5 md:grid-cols-2">
            {secondary.map((a) => (
              <CompactArticle key={a.id} article={a} />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl bg-white p-5 shadow-card">
        <SectionTitle>Latest News</SectionTitle>
        <ArticleGrid articles={latest.docs} />
        {latest.hasNextPage && <LoadMore startPage={2} limit={GRID_SIZE} excludeIds={topIds} />}
      </section>
    </div>
  )
}

function HomeSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="h-96 animate-pulse rounded-xl bg-white shadow-card" />
      <div className="h-[32rem] animate-pulse rounded-xl bg-white shadow-card" />
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent />
      </Suspense>
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar />
      </Suspense>
    </div>
  )
}
