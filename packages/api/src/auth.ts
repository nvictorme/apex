import { apiClient } from './apiClient'
import { tokenStorage } from './tokenStorage'

interface LoginResponse {
  token: string
  user: { id: string; email: string }
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const response = await apiClient
    .post('users/login', { json: { email, password } })
    .json<LoginResponse>()
  await tokenStorage.set(response.token)
  return response
}

export async function logout(): Promise<void> {
  try {
    await apiClient.post('users/logout').json()
  } finally {
    await tokenStorage.remove()
  }
}

export async function getMe(): Promise<LoginResponse['user'] | null> {
  try {
    const response = await apiClient.get('users/me').json<{ user: LoginResponse['user'] }>()
    return response.user
  } catch {
    return null
  }
}
