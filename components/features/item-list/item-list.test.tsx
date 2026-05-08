import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ItemList } from './item-list'
import { useItemsStore } from '@/store/items-store'
import { MOCK_ITEMS } from '@/lib/mock-data'

// ─── Mocks ────────────────────────────────────────────────────────────────────

// Intercept fetch calls made by ItemList
global.fetch = jest.fn()

const mockFetchSuccess = () => {
  ;(global.fetch as jest.Mock).mockResolvedValueOnce({
    ok: true,
    json: async () => ({ data: MOCK_ITEMS, total: MOCK_ITEMS.length, page: 1, pageSize: 50 }),
  })
}

const mockFetchError = () => {
  ;(global.fetch as jest.Mock).mockResolvedValueOnce({
    ok: false,
    statusText: 'Internal Server Error',
  })
}

// Mock Zustand store — use the real implementation for integration-style tests
// but reset between tests via jest's module isolation
jest.mock('@/store/items-store', () => {
  const actual = jest.requireActual('@/store/items-store')
  return actual
})

// Mock FilterBar to isolate ItemList behaviour
jest.mock('@/components/features/filter-bar/filter-bar', () => ({
  FilterBar: () => <div data-testid="filter-bar" />,
}))

// ─── Tests ────────────────────────────────────────────────────────────────────

beforeEach(() => {
  jest.clearAllMocks()
  // Reset filter state between tests so status/priority changes don't bleed across
  act(() => {
    useItemsStore.getState().resetFilters()
  })
})

describe('ItemList', () => {
  it('shows loading skeletons while fetching', () => {
    mockFetchSuccess()
    render(<ItemList />)
    const skeletons = document.querySelectorAll('.animate-pulse')
    expect(skeletons.length).toBeGreaterThan(0)
  })

  it('renders items after successful fetch', async () => {
    mockFetchSuccess()
    render(<ItemList />)
    await waitFor(() => {
      expect(screen.getByText(MOCK_ITEMS[0].title)).toBeInTheDocument()
    })
  })

  it('shows an error alert when the fetch fails', async () => {
    mockFetchError()
    render(<ItemList />)
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument()
    })
  })

  it('renders the filter bar', async () => {
    mockFetchSuccess()
    render(<ItemList />)
    expect(screen.getByTestId('filter-bar')).toBeInTheDocument()
  })

  /**
   * FAILING TEST — Exercise A #2
   *
   * This test documents the stale useMemo bug. Setting the status filter to 'active'
   * updates the Zustand store, but the `filteredItems` memo in ItemList only has
   * `[items]` as a dependency — so the displayed list is never re-derived.
   *
   * Expected behaviour: after setStatusFilter('active'), the pending item disappears.
   * Actual behaviour (with bug): the pending item remains — the memo is stale.
   *
   * Fix: add `filters.status`, `filters.priority`, and `filters.search` to the
   * dependency array, or replace the local memo with `useItemsStore(selectFilteredItems)`.
   */
  it('filters items by status when filter changes (currently broken — Exercise A #2)', async () => {
    const activeItem = {
      ...MOCK_ITEMS[0],
      id: 'test-active',
      status: 'active' as const,
      title: 'Should Stay Visible',
    }
    const pendingItem = {
      ...MOCK_ITEMS[1],
      id: 'test-pending',
      status: 'pending' as const,
      title: 'Should Be Hidden',
    }

    ;(global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: [activeItem, pendingItem],
        total: 2,
        page: 1,
        pageSize: 50,
      }),
    })

    render(<ItemList />)

    // Both items visible after load
    await waitFor(() => {
      expect(screen.getByText('Should Stay Visible')).toBeInTheDocument()
      expect(screen.getByText('Should Be Hidden')).toBeInTheDocument()
    })

    // Apply status filter via the store — this is what the chip does
    act(() => {
      useItemsStore.getState().setStatusFilter('active')
    })

    // Pending item should no longer be visible after filtering to 'active'
    // This assertion FAILS with the bug (stale memo ignores filter change)
    // and PASSES once the dependency array or selector is fixed
    await waitFor(() => {
      expect(screen.queryByText('Should Be Hidden')).not.toBeInTheDocument()
      expect(screen.getByText('Should Stay Visible')).toBeInTheDocument()
    })
  })
})
