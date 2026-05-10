import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { postsApi } from '../posts'
import type { CreatePostData, UpdatePostData } from '../posts'
import type { CollectionQuery } from '../types'

export const postKeys = {
  all: ['posts'] as const,
  lists: () => [...postKeys.all, 'list'] as const,
  list: (query?: CollectionQuery) => [...postKeys.lists(), query] as const,
  details: () => [...postKeys.all, 'detail'] as const,
  detail: (id: number) => [...postKeys.details(), id] as const,
}

export function usePosts(query?: CollectionQuery) {
  return useQuery({
    queryKey: postKeys.list(query),
    queryFn: () => postsApi.getAll(query),
  })
}

export function usePost(id: number) {
  return useQuery({
    queryKey: postKeys.detail(id),
    queryFn: () => postsApi.getById(id),
    enabled: id > 0,
  })
}

export function useCreatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreatePostData) => postsApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: postKeys.lists() }),
  })
}

export function useUpdatePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }: { id: number } & UpdatePostData) =>
      postsApi.update(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: postKeys.detail(id) })
      qc.invalidateQueries({ queryKey: postKeys.lists() })
    },
  })
}

export function useDeletePost() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => postsApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: postKeys.lists() }),
  })
}
