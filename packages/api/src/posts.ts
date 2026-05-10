import { apiClient } from './apiClient'
import type { Post } from '@apex/types'
import type { PaginatedDocs, CollectionQuery } from './types'

export interface CreatePostData {
  title: string
  content?: Post['content']
  author?: number
  publishedAt?: string
}

export interface UpdatePostData {
  title?: string
  content?: Post['content']
  author?: number
  publishedAt?: string | null
}

export const postsApi = {
  getAll: (query?: CollectionQuery) =>
    apiClient
      .get('posts', { searchParams: query as Record<string, string | number> | undefined })
      .json<PaginatedDocs<Post>>(),

  getById: (id: number) => apiClient.get(`posts/${id}`).json<Post>(),

  create: (data: CreatePostData) =>
    apiClient.post('posts', { json: data }).json<Post>(),

  update: (id: number, data: UpdatePostData) =>
    apiClient.patch(`posts/${id}`, { json: data }).json<Post>(),

  delete: (id: number) =>
    apiClient.delete(`posts/${id}`).json<{ message: string; doc: Post }>(),
}
