import Link from 'next/link'
import { Suspense } from 'react'

import { getCategories } from '@/lib/cms'

import { TodayDate } from './TodayDate'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-baseline gap-0.5 select-none">
      <span className={`text-2xl font-black tracking-tight ${light ? 'text-white' : 'text-navy'}`}>KUBERA</span>
      <span className="rounded bg-cyan-400 px-1 text-[0.6rem] font-bold text-navy">NOW</span>
    </span>
  )
}

async function NavLinks() {
  const categories = (await getCategories()).filter((c) => c.showInNav !== false)
  return (
    <>
      {categories.map((c) => (
        <Link
          key={c.id}
          href={`/${c.slug}`}
          className="shrink-0 px-3 py-3 text-sm font-medium whitespace-nowrap text-white/90 hover:bg-white/10 hover:text-white"
        >
          {c.name}
        </Link>
      ))}
    </>
  )
}

export function Header() {
  return (
    <header>
      <div className="bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" aria-label="KuberaNow home">
            <Logo />
          </Link>
          <TodayDate />
        </div>
      </div>
      <nav className="bg-brand shadow" aria-label="Categories">
        <div className="mx-auto flex max-w-7xl overflow-x-auto px-2 [scrollbar-width:none]">
          <Link
            href="/"
            className="shrink-0 bg-white/10 px-3 py-3 text-sm font-semibold text-white hover:bg-white/20"
            aria-label="Home"
          >
            Home
          </Link>
          <Suspense fallback={null}>
            <NavLinks />
          </Suspense>
        </div>
      </nav>
    </header>
  )
}
