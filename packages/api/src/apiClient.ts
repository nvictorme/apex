import ky from 'ky'
import { tokenStorage } from './tokenStorage'

const BASE_URL =
  (typeof process !== 'undefined' && process.env.EXPO_PUBLIC_API_URL) ||
  'http://localhost:3000/api'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// Deduplicates concurrent refresh attempts into a single in-flight request.
let refreshPromise: Promise<string | null> | null = null

async function doRefresh(): Promise<string | null> {
  try {
    const token = await tokenStorage.get()
    if (!token) return null
    const data = await ky
      .post(`${BASE_URL}/users/refresh-token`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .json<{ refreshedToken: string }>()
    await tokenStorage.set(data.refreshedToken)
    return data.refreshedToken
  } catch {
    return null
  }
}

function refreshToken(): Promise<string | null> {
  if (!refreshPromise) {
    refreshPromise = doRefresh().finally(() => {
      refreshPromise = null
    })
  }
  return refreshPromise
}

export const apiClient = ky.create({
  prefixUrl: BASE_URL,
  hooks: {
    beforeRequest: [
      async (request) => {
        const token = await tokenStorage.get()
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
      },
    ],
    afterResponse: [
      // Transparent token refresh on 401: retry once with the new token.
      // Uses raw fetch for the retry to avoid re-entering these hooks.
      async (request, _options, response) => {
        if (response.status !== 401) return
        const newToken = await refreshToken()
        if (newToken) {
          request.headers.set('Authorization', `Bearer ${newToken}`)
          return fetch(request)
        }
        await tokenStorage.remove()
      },
      // Normalize non-2xx responses into ApiError using Payload's error shape.
      async (_request, _options, response) => {
        if (response.ok) return
        let message = response.statusText
        try {
          const body = (await response.clone().json()) as {
            errors?: Array<{ message: string }>
            message?: string
          }
          message = body.errors?.[0]?.message ?? body.message ?? message
        } catch {}
        throw new ApiError(response.status, message)
      },
    ],
  },
})
