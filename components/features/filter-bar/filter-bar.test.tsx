import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterBar } from './filter-bar'

// Mock the Zustand store
const mockSetSearch = jest.fn()
const mockSetStatusFilter = jest.fn()
const mockSetPriorityFilter = jest.fn()
const mockResetFilters = jest.fn()

const defaultFilters = {
  search: '',
  status: 'all' as const,
  priority: 'all' as const,
  sourceId: 'all' as const,
  sortField: 'createdAt' as const,
  sortDirection: 'desc' as const,
}

jest.mock('@/store/items-store', () => ({
  useItemsStore: () => ({
    filters: defaultFilters,
    setSearch: mockSetSearch,
    setStatusFilter: mockSetStatusFilter,
    setPriorityFilter: mockSetPriorityFilter,
    resetFilters: mockResetFilters,
  }),
}))

beforeEach(() => {
  jest.clearAllMocks()
})

describe('FilterBar', () => {
  it('renders the search input', () => {
    render(<FilterBar />)
    expect(screen.getByRole('textbox', { name: /search items/i })).toBeInTheDocument()
  })

  it('renders status filter chips', () => {
    render(<FilterBar />)
    // Two "All" chips exist (status + priority), so we check count
    expect(screen.getAllByText('All')).toHaveLength(2)
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getByText('Pending')).toBeInTheDocument()
    expect(screen.getByText('Resolved')).toBeInTheDocument()
  })

  it('renders priority filter chips', () => {
    render(<FilterBar />)
    expect(screen.getByText('High')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Low')).toBeInTheDocument()
  })

  it('calls setSearch when typing in the search input', async () => {
    render(<FilterBar />)
    await userEvent.type(screen.getByRole('textbox', { name: /search items/i }), 'auth')
    expect(mockSetSearch).toHaveBeenCalled()
  })

  it('calls setStatusFilter when a status chip is clicked', async () => {
    render(<FilterBar />)
    await userEvent.click(screen.getByText('Active'))
    expect(mockSetStatusFilter).toHaveBeenCalledWith('active')
  })

  it('calls setPriorityFilter when a priority chip is clicked', async () => {
    render(<FilterBar />)
    await userEvent.click(screen.getByText('High'))
    expect(mockSetPriorityFilter).toHaveBeenCalledWith('high')
  })

  it('does not show "Clear all filters" button when no filters active', () => {
    render(<FilterBar />)
    expect(screen.queryByText(/clear all/i)).not.toBeInTheDocument()
  })
})
