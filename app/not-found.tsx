import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--color-background)] text-center">
      <p className="text-6xl font-bold text-[var(--color-primary)]">404</p>
      <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
        Page not found
      </h1>
      <p className="text-sm text-[var(--color-text-muted)]">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-[var(--radius)] bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-primary-hover)] transition-colors"
      >
        Back to home
      </Link>
    </div>
  )
}
