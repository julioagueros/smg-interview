'use client'

import { useItemsStore } from '@/store/items-store'
import { Chip } from '@/components/ui/chip/chip'
import { Input } from '@/components/ui/input/input'
import type { ItemStatus, ItemPriority } from '@/lib/types'

const STATUS_OPTIONS: { label: string; value: ItemStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Pending', value: 'pending' },
  { label: 'Resolved', value: 'resolved' },
]

const PRIORITY_OPTIONS: { label: string; value: ItemPriority | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
]

// TODO: sort controls (Exercise B)
// Add sort field and direction controls here.
// The store already has sortField and sortDirection in FilterState.
// Consider: should this be a button group, a <select>, or chips using the CVA pattern?
// Should sort state live in the Zustand store, URL search params, or local component state?

export function FilterBar() {
  const { filters, setSearch, setStatusFilter, setPriorityFilter, resetFilters } =
    useItemsStore()

  const hasActiveFilters =
    filters.search !== '' || filters.status !== 'all' || filters.priority !== 'all'

  return (
    <div className="flex flex-col gap-3">
      <Input
        aria-label="Search items"
        placeholder="Search by title, description, or tag…"
        value={filters.search}
        onChange={e => setSearch(e.target.value)}
        inputSize="md"
        startAdornment={
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
          Status
        </span>
        {STATUS_OPTIONS.map(option => (
          <Chip
            key={option.value}
            label={option.label}
            selected={filters.status === option.value}
            onToggle={() => setStatusFilter(option.value)}
            size="sm"
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
          Priority
        </span>
        {PRIORITY_OPTIONS.map(option => (
          <Chip
            key={option.value}
            label={option.label}
            selected={filters.priority === option.value}
            onToggle={() => setPriorityFilter(option.value)}
            size="sm"
          />
        ))}
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetFilters}
          className="self-start text-xs text-[var(--color-text-muted)] hover:text-[var(--color-danger)] underline underline-offset-2 transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  )
}
