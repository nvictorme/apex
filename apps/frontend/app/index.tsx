import { Redirect } from 'expo-router'
import { View } from 'react-native'
import { useAuthStore } from '@/stores/authStore'

export default function Index() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const hasHydrated = useAuthStore((s) => s._hasHydrated)

  if (!hasHydrated) return <View className="flex-1 bg-gray-50" />
  return <Redirect href={isAuthenticated ? '/(app)/' : '/(auth)/login'} />
}
