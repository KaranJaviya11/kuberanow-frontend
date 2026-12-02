import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow-card">
      <p className="text-5xl font-black text-brand/20">404</p>
      <h1 className="mt-3 text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-muted">The article or page you are looking for does not exist or was unpublished.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </div>
  )
}
