'use client'

import { useEffect, useMemo, useState } from 'react'
import { useItemsStore, selectFilteredItems } from '@/store/items-store'
import { Card } from '@/components/ui/card/card'
import { FilterBar } from '@/components/features/filter-bar/filter-bar'
import { formatRelativeDate, cn } from '@/lib/utils'
import type { Item, ItemStatus, ItemPriority } from '@/lib/types'

// ─── Status Badge (inline — Exercise C asks candidates to extract this) ───────

const STATUS_STYLES: Record<ItemStatus, string> = {
  pending:
    'bg-[var(--color-status-pending-bg)] text-[var(--color-status-pending-text)]',
  active:
    'bg-[var(--color-status-active-bg)] text-[var(--color-status-active-text)]',
  resolved:
    'bg-[var(--color-status-resolved-bg)] text-[var(--color-status-resolved-text)]',
}

const PRIORITY_STYLES: Record<ItemPriority, string> = {
  high: 'text-[var(--color-priority-high)]',
  medium: 'text-[var(--color-priority-medium)]',
  low: 'text-[var(--color-text-muted)]',
}

function InlineStatusBadge({ status }: { status: ItemStatus }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-medium',
        STATUS_STYLES[status]
      )}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

// ─── Item Card ────────────────────────────────────────────────────────────────

function ItemCard({ item }: { item: Item }) {
  return (
    <Card variant="default" padding="none" className="hover:shadow-[var(--shadow-raised)] transition-shadow">
      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] leading-snug">
            {item.title}
          </h3>
          <InlineStatusBadge status={item.status} />
        </div>

        <p className="text-xs text-[var(--color-text-secondary)] line-clamp-2">
          {item.description}
        </p>

        <div className="flex items-center gap-3 pt-1">
          <span
            className={cn(
              'text-xs font-medium',
              PRIORITY_STYLES[item.priority]
            )}
          >
            ↑ {item.priority.charAt(0).toUpperCase() + item.priority.slice(1)}
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            {formatRelativeDate(item.updatedAt)}
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">
            {item.sourceId}
          </span>
        </div>

        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {item.tags.map(tag => (
              <span
                key={tag}
                className="rounded-[var(--radius-sm)] bg-[var(--color-primary-subtle)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
      <div
        className="text-4xl"
        role="img"
        aria-label={hasFilters ? 'No results' : 'Empty list'}
      >
        {hasFilters ? '🔍' : '📋'}
      </div>
      <p className="text-sm font-medium text-[var(--color-text-primary)]">
        {hasFilters ? 'No items match your filters' : 'No items yet'}
      </p>
      <p className="text-xs text-[var(--color-text-muted)]">
        {hasFilters
          ? 'Try adjusting your search or clearing the filters.'
          : 'Items will appear here once they are created.'}
      </p>
    </div>
  )
}

// ─── Item List ────────────────────────────────────────────────────────────────

/**
 * BUG (Exercise A #2): The `filteredItems` memo is missing `statusFilter` in its
 * dependency array. When the user changes the status filter chip, the store updates
 * correctly but this component does not re-derive the list — it shows stale results.
 *
 * The fix is to use the `selectFilteredItems` selector from the store (which reads
 * the full filter state) rather than maintaining a parallel local computation.
 */
export function ItemList() {
  const { items, isLoading, error, filters, setItems, setLoading, setError } =
    useItemsStore()

  // ── Fetch items on mount ────────────────────────────────────────────────────
  useEffect(() => {
    async function fetchItems() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/items')
        if (!res.ok) throw new Error(`Failed to fetch: ${res.statusText}`)
        const data = await res.json()
        setItems(data.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }
    fetchItems()
  }, [setItems, setLoading, setError])

  // ── BUG: Missing statusFilter in dependency array ───────────────────────────
  // This memo re-runs when `items` changes, but not when the status/priority
  // filter changes. The displayed list will be stale after the first filter click.
  //
  // Correct fix: replace this with `selectFilteredItems(useItemsStore())` or
  // use the Zustand selector pattern: useItemsStore(selectFilteredItems)
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (
          !item.title.toLowerCase().includes(q) &&
          !item.description.toLowerCase().includes(q)
        ) {
          return false
        }
      }
      if (filters.status !== 'all' && item.status !== filters.status) return false
      if (filters.priority !== 'all' && item.priority !== filters.priority) return false
      return true
    })
  }, [items]) // BUG: missing filters.status, filters.priority, filters.search

  const hasActiveFilters =
    filters.search !== '' || filters.status !== 'all' || filters.priority !== 'all'

  return (
    <div className="flex flex-col gap-6">
      <FilterBar />

      <div className="flex items-center justify-between">
        <p className="text-sm text-[var(--color-text-muted)]">
          {isLoading
            ? 'Loading…'
            : `${filteredItems.length} item${filteredItems.length !== 1 ? 's' : ''}`}
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-[var(--radius)] border border-[var(--color-danger)] bg-[var(--color-danger-bg)] px-4 py-3 text-sm text-[var(--color-danger)]"
        >
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-[var(--radius)] bg-[var(--color-border)]"
              aria-hidden="true"
            />
          ))}
        </div>
      ) : filteredItems.length === 0 ? (
        <EmptyState hasFilters={hasActiveFilters} />
      ) : (
        <ul
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Items list"
        >
          {filteredItems.map(item => (
            <li key={item.id}>
              <ItemCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
