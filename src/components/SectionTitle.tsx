import Link from 'next/link'

/** Section heading with the blue left bar, optionally with a "More" link. */
export function SectionTitle({
  children,
  href,
  as: Tag = 'h2',
}: {
  children: React.ReactNode
  href?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
      <Tag className="flex items-center gap-2.5 text-lg font-semibold text-ink">
        <span className="h-5 w-1 rounded-full bg-brand" aria-hidden />
        {children}
      </Tag>
      {href && (
        <Link href={href} className="text-sm font-medium text-brand underline underline-offset-2">
          More ›
        </Link>
      )}
    </div>
  )
}
