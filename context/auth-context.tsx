'use client'

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react'
import type { User } from '@/lib/types'
import { MOCK_USERS } from '@/lib/mock-data'

// ─── Context Shape ────────────────────────────────────────────────────────────

interface AuthContextValue {
  /** The currently active user (simulates the logged-in session). */
  currentUser: User
  /** All available mock users — used for the user-switcher in the header. */
  allUsers: User[]
  /** Switch the active user (demo / interview helper). */
  switchUser: (userId: string) => void
  /** Returns true if the current user can see items from the given sourceId. */
  canAccessSource: (sourceId: string) => boolean
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextValue | null>(null)

// ─── Provider ─────────────────────────────────────────────────────────────────

interface AuthProviderProps {
  children: ReactNode
  /** Optionally pre-seed an initial user (useful for server-side rendering). */
  initialUserId?: string
}

export function AuthProvider({ children, initialUserId = 'user-2' }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<User>(
    () => MOCK_USERS.find(u => u.id === initialUserId) ?? MOCK_USERS[0]
  )

  const switchUser = useCallback((userId: string) => {
    const user = MOCK_USERS.find(u => u.id === userId)
    if (user) setCurrentUser(user)
  }, [])

  const canAccessSource = useCallback(
    (sourceId: string) => currentUser.sourceIds.includes(sourceId),
    [currentUser]
  )

  return (
    <AuthContext.Provider
      value={{ currentUser, allUsers: MOCK_USERS, switchUser, canAccessSource }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}
