import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { zustandStorage } from './storage'

interface UsersState {
  page: number
  limit: number
  setPage: (page: number) => void
  setLimit: (limit: number) => void
}

export const useUsersStore = create<UsersState>()(
  persist(
    (set) => ({
      page: 1,
      limit: 10,
      setPage: (page) => set({ page }),
      setLimit: (limit) => set({ limit }),
    }),
    {
      name: 'apex-users-prefs',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
)
