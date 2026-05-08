// ─── Domain Types ────────────────────────────────────────────────────────────

export type ItemStatus = 'pending' | 'active' | 'resolved'
export type ItemPriority = 'low' | 'medium' | 'high'

export interface Item {
  id: string
  title: string
  description: string
  status: ItemStatus
  priority: ItemPriority
  sourceId: string
  tags: string[]
  assigneeId: string | null
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'member' | 'viewer'
  avatarUrl: string | null
  sourceIds: string[]
}

export interface Recommendation {
  id: string
  itemId: string
  title: string
  reason: string
  score: number
  sourceId: string
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T
  total: number
  page: number
  pageSize: number
}

export interface ApiError {
  error: string
  message: string
  statusCode: number
}

// ─── Filter & Sort Types ──────────────────────────────────────────────────────

export type SortField = 'createdAt' | 'updatedAt' | 'priority' | 'title' | 'status'
export type SortDirection = 'asc' | 'desc'

export interface FilterState {
  search: string
  status: ItemStatus | 'all'
  priority: ItemPriority | 'all'
  sourceId: string | 'all'
  sortField: SortField
  sortDirection: SortDirection
}
