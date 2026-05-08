'use client'

import { useAuth } from '@/context/auth-context'
import { useTheme } from '@/context/theme-context'

export function Header() {
  const { currentUser, allUsers, switchUser } = useAuth()
  const { resolvedTheme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-[var(--radius)] bg-[var(--color-primary)] flex items-center justify-center">
            <span className="text-xs font-bold text-white">IR</span>
          </div>
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            Interview Repo
          </span>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-3">
          {/* User switcher — demo only */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="user-select"
              className="text-xs text-[var(--color-text-muted)] hidden sm:block"
            >
              Viewing as:
            </label>
            <select
              id="user-select"
              value={currentUser.id}
              onChange={e => switchUser(e.target.value)}
              className="rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-1 text-xs text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]"
              aria-label="Switch active user"
            >
              {allUsers.map(user => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-8 w-8 items-center justify-center rounded-[var(--radius)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-subtle)] hover:text-[var(--color-primary)] transition-colors"
          >
            {resolvedTheme === 'dark' ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* User avatar */}
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white"
            aria-label={`Logged in as ${currentUser.name}`}
            title={currentUser.name}
          >
            {currentUser.name
              .split(' ')
              .map(n => n[0])
              .join('')
              .toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  )
}
