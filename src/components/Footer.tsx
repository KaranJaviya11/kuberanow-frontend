import Link from 'next/link'
import { Suspense } from 'react'

import { getCategories } from '@/lib/cms'

import { Logo } from './Header'

async function CategoryLinks() {
  const categories = await getCategories()
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
      {categories.map((c) => (
        <li key={c.id}>
          <Link href={`/${c.slug}`} className="text-white/80 hover:text-white">
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="mt-12 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
            Independent business and financial news. Markets, economy, companies and personal finance, explained
            simply.
          </p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-cyan-300 uppercase">News</h2>
          <Suspense fallback={null}>
            <CategoryLinks />
          </Suspense>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold tracking-wider text-cyan-300 uppercase">Company</h2>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-white/60">
          Demo project built with Payload CMS and Next.js.
        </p>
      </div>
    </footer>
  )
}
