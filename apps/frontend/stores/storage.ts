import * as SecureStore from 'expo-secure-store'
import { Platform } from 'react-native'
import type { StateStorage } from 'zustand/middleware'

export const zustandStorage: StateStorage = {
  getItem: (name) => {
    if (Platform.OS === 'web') return localStorage.getItem(name)
    return SecureStore.getItemAsync(name)
  },
  setItem: (name, value) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(name, value)
      return
    }
    return SecureStore.setItemAsync(name, value)
  },
  removeItem: (name) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(name)
      return
    }
    return SecureStore.deleteItemAsync(name)
  },
}
