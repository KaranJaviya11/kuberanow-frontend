import Link from 'next/link'

import { articleHref, getArticles, getCategories } from '@/lib/cms'
import type { ArticleCard } from '@/lib/types'

/** Box with a title, "See more" link and numbered headlines (01, 02, …). */
export function HeadlineBox({ title, href, articles }: { title: string; href?: string; articles: ArticleCard[] }) {
  if (!articles.length) return null
  return (
    <section className="rounded-xl bg-white p-5 shadow-card">
      <div className="mb-2 flex items-center justify-between border-b border-line pb-2">
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        {href && (
          <Link href={href} className="text-xs font-medium text-brand underline underline-offset-2">
            See more
          </Link>
        )}
      </div>
      <ol>
        {articles.map((a, i) => (
          <li key={a.id} className="border-b border-line last:border-0">
            <Link href={articleHref(a)} className="group flex gap-3 py-3">
              <span className="text-xl leading-none font-semibold text-brand/30">{String(i + 1).padStart(2, '0')}</span>
              <span className="line-clamp-2 text-sm leading-snug font-medium text-ink group-hover:text-brand">
                {a.title}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Right-hand column: latest headlines for a few categories. */
export async function Sidebar({ exclude }: { exclude?: string }) {
  const categories = (await getCategories()).filter((c) => c.slug !== exclude).slice(0, 3)
  const boxes = await Promise.all(
    categories.map(async (c) => ({ category: c, articles: (await getArticles({ category: c.slug, limit: 4 })).docs })),
  )

  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-4 lg:self-start">
      {boxes.map(({ category, articles }) => (
        <HeadlineBox key={category.id} title={category.name} href={`/${category.slug}`} articles={articles} />
      ))}
      <section className="rounded-xl bg-gradient-to-br from-navy to-brand p-6 text-white shadow-card">
        <p className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">KuberaNow</p>
        <h2 className="mt-2 text-xl font-bold">Business news that matters</h2>
        <p className="mt-2 text-sm text-white/80">
          Markets, economy and personal finance explained simply, updated by our editors every day.
        </p>
      </section>
    </aside>
  )
}

export function SidebarSkeleton() {
  return (
    <aside className="flex flex-col gap-6">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-72 animate-pulse rounded-xl bg-white shadow-card" />
      ))}
    </aside>
  )
}
