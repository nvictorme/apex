import { View, Text, TouchableOpacity } from 'react-native'
import type { User } from '@apex/types'

interface UserCardProps {
  user: User
  onPress?: () => void
  onDelete?: () => void
}

export function UserCard({ user, onPress, onDelete }: UserCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white border border-gray-200 rounded-xl p-4 mb-3"
      activeOpacity={0.7}
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1 mr-3">
          <Text className="text-base font-semibold text-gray-900">{user.email}</Text>
          <Text className="text-xs text-gray-400 mt-1">
            ID: {user.id} · {new Date(user.createdAt).toLocaleDateString()}
          </Text>
        </View>
        {onDelete && (
          <TouchableOpacity
            onPress={onDelete}
            className="bg-red-50 border border-red-200 px-3 py-2 rounded-lg"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text className="text-red-600 text-sm font-medium">Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  )
}
