'use client'

import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { FilterState, Item, ItemPriority, ItemStatus, SortDirection, SortField } from '@/lib/types'

// ─── State Shape ──────────────────────────────────────────────────────────────

interface ItemsStoreState {
  items: Item[]
  isLoading: boolean
  error: string | null
  filters: FilterState
}

interface ItemsStoreActions {
  setItems: (items: Item[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  setSearch: (search: string) => void
  setStatusFilter: (status: ItemStatus | 'all') => void
  setPriorityFilter: (priority: ItemPriority | 'all') => void
  setSourceFilter: (sourceId: string | 'all') => void
  // TODO: sort controls — add setSortField and setSortDirection here (Exercise B)
  // setSortField: (field: SortField) => void
  // setSortDirection: (direction: SortDirection) => void
  resetFilters: () => void
}

type ItemsStore = ItemsStoreState & ItemsStoreActions

// ─── Initial State ────────────────────────────────────────────────────────────

const initialFilters: FilterState = {
  search: '',
  status: 'all',
  priority: 'all',
  sourceId: 'all',
  sortField: 'createdAt',
  sortDirection: 'desc',
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useItemsStore = create<ItemsStore>()(
  devtools(
    (set) => ({
      items: [],
      isLoading: false,
      error: null,
      filters: initialFilters,

      setItems: (items) => set({ items }, false, 'setItems'),
      setLoading: (isLoading) => set({ isLoading }, false, 'setLoading'),
      setError: (error) => set({ error }, false, 'setError'),

      setSearch: (search) =>
        set(state => ({ filters: { ...state.filters, search } }), false, 'setSearch'),

      setStatusFilter: (status) =>
        set(state => ({ filters: { ...state.filters, status } }), false, 'setStatusFilter'),

      setPriorityFilter: (priority) =>
        set(state => ({ filters: { ...state.filters, priority } }), false, 'setPriorityFilter'),

      setSourceFilter: (sourceId) =>
        set(state => ({ filters: { ...state.filters, sourceId } }), false, 'setSourceFilter'),

      resetFilters: () =>
        set({ filters: initialFilters }, false, 'resetFilters'),
    }),
    { name: 'items-store' }
  )
)

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectFilteredItems = (state: ItemsStore): Item[] => {
  const { items, filters } = state
  return items
    .filter(item => {
      if (filters.search) {
        const q = filters.search.toLowerCase()
        const matches =
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some(tag => tag.toLowerCase().includes(q))
        if (!matches) return false
      }
      if (filters.status !== 'all' && item.status !== filters.status) return false
      if (filters.priority !== 'all' && item.priority !== filters.priority) return false
      if (filters.sourceId !== 'all' && item.sourceId !== filters.sourceId) return false
      return true
    })
    .sort((a, b) => {
      const { sortField, sortDirection } = filters
      let comparison = 0

      if (sortField === 'createdAt' || sortField === 'updatedAt') {
        comparison = new Date(a[sortField]).getTime() - new Date(b[sortField]).getTime()
      } else if (sortField === 'title') {
        comparison = a.title.localeCompare(b.title)
      } else if (sortField === 'priority') {
        const order: Record<string, number> = { high: 0, medium: 1, low: 2 }
        comparison = (order[a.priority] ?? 1) - (order[b.priority] ?? 1)
      } else if (sortField === 'status') {
        comparison = a.status.localeCompare(b.status)
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })
}
