import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { zustandStorage } from './storage'

interface PostsState {
  page: number
  limit: number
  setPage: (page: number) => void
  setLimit: (limit: number) => void
}

export const usePostsStore = create<PostsState>()(
  persist(
    (set) => ({
      page: 1,
      limit: 10,
      setPage: (page) => set({ page }),
      setLimit: (limit) => set({ limit }),
    }),
    {
      name: 'apex-posts-prefs',
      storage: createJSONStorage(() => zustandStorage),
    },
  ),
)
