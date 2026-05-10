import { apiClient } from './apiClient'
import type { User } from '@apex/types'
import type { PaginatedDocs, CollectionQuery } from './types'

export interface CreateUserData {
  email: string
  password: string
}

export interface UpdateUserData {
  email?: string
  password?: string
}

export const usersApi = {
  getAll: (query?: CollectionQuery) =>
    apiClient
      .get('users', { searchParams: query as Record<string, string | number> | undefined })
      .json<PaginatedDocs<User>>(),

  getById: (id: number) => apiClient.get(`users/${id}`).json<User>(),

  create: (data: CreateUserData) =>
    apiClient.post('users', { json: data }).json<User>(),

  update: (id: number, data: UpdateUserData) =>
    apiClient.patch(`users/${id}`, { json: data }).json<User>(),

  delete: (id: number) =>
    apiClient.delete(`users/${id}`).json<{ message: string; doc: User }>(),
}
