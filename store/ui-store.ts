'use client'

import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

type Theme = 'light' | 'dark' | 'system'

interface UIStoreState {
  theme: Theme
  sidebarOpen: boolean
  activeUserId: string
}

interface UIStoreActions {
  setTheme: (theme: Theme) => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setActiveUserId: (userId: string) => void
}

type UIStore = UIStoreState & UIStoreActions

export const useUIStore = create<UIStore>()(
  devtools(
    persist(
      (set) => ({
        theme: 'system',
        sidebarOpen: true,
        activeUserId: 'user-2',

        setTheme: (theme) => set({ theme }, false, 'setTheme'),
        toggleSidebar: () =>
          set(state => ({ sidebarOpen: !state.sidebarOpen }), false, 'toggleSidebar'),
        setSidebarOpen: (sidebarOpen) =>
          set({ sidebarOpen }, false, 'setSidebarOpen'),
        setActiveUserId: (activeUserId) =>
          set({ activeUserId }, false, 'setActiveUserId'),
      }),
      { name: 'ui-store' }
    ),
    { name: 'ui-store' }
  )
)
