import * as SecureStore from 'expo-secure-store'

const TOKEN_KEY = 'apex_auth_token'

// localStorage is only defined in browser environments; native has neither window nor localStorage.
const isWeb = typeof localStorage !== 'undefined'

export const tokenStorage = {
  get: async (): Promise<string | null> => {
    if (isWeb) return localStorage.getItem(TOKEN_KEY)
    return SecureStore.getItemAsync(TOKEN_KEY)
  },
  set: async (token: string): Promise<void> => {
    if (isWeb) { localStorage.setItem(TOKEN_KEY, token); return }
    await SecureStore.setItemAsync(TOKEN_KEY, token)
  },
  remove: async (): Promise<void> => {
    if (isWeb) { localStorage.removeItem(TOKEN_KEY); return }
    await SecureStore.deleteItemAsync(TOKEN_KEY)
  },
}
