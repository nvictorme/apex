import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import { router } from 'expo-router'
import { logout } from '@apex/api'
import { useAuthStore } from '@/stores/authStore'

export default function HomeScreen() {
  const { user, clear } = useAuthStore()

  async function handleLogout() {
    await logout()
    clear()
    router.replace('/(auth)/login')
  }

  return (
    <ScrollView className="flex-1 bg-gray-50" contentContainerStyle={{ padding: 24, paddingTop: 56 }}>
      <Text className="text-2xl font-bold text-gray-900 mb-1">
        Welcome{user ? `, ${user.email.split('@')[0]}` : ''}
      </Text>
      <Text className="text-gray-500 mb-8">Manage your content below.</Text>

      <Text className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Content
      </Text>

      <TouchableOpacity
        onPress={() => router.navigate('/(app)/posts')}
        className="bg-white border border-gray-200 rounded-xl p-5 mb-3 flex-row items-center"
        activeOpacity={0.7}
      >
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900">Posts</Text>
          <Text className="text-sm text-gray-500 mt-0.5">Create and manage blog posts</Text>
        </View>
        <Text className="text-gray-400 text-lg">›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.navigate('/(app)/users')}
        className="bg-white border border-gray-200 rounded-xl p-5 mb-8 flex-row items-center"
        activeOpacity={0.7}
      >
        <View className="flex-1">
          <Text className="text-base font-semibold text-gray-900">Users</Text>
          <Text className="text-sm text-gray-500 mt-0.5">Manage user accounts</Text>
        </View>
        <Text className="text-gray-400 text-lg">›</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleLogout}
        className="border border-red-200 rounded-xl p-4 items-center"
        activeOpacity={0.7}
      >
        <Text className="text-red-600 font-medium">Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}
