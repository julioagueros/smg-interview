import { Header } from '@/components/features/header/header'
import { ItemList } from '@/components/features/item-list/item-list'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            Items
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Browse and filter work items across your permitted sources.
          </p>
        </div>
        <ItemList />
      </main>
    </div>
  )
}
