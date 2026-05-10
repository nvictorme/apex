import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { zustandStorage } from './storage'
import type { User } from '@apex/types'

type AuthUser = Pick<User, 'id' | 'email'>

interface AuthState {
  user: AuthUser | null
  isAuthenticated: boolean
  _hasHydrated: boolean
  setUser: (user: AuthUser | null) => void
  clear: () => void
  setHasHydrated: (val: boolean) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      _hasHydrated: false,
      setUser: (user) => set({ user, isAuthenticated: user !== null }),
      clear: () => set({ user: null, isAuthenticated: false }),
      setHasHydrated: (val) => set({ _hasHydrated: val }),
    }),
    {
      name: 'apex-auth',
      storage: createJSONStorage(() => zustandStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
    },
  ),
)
