import { View, Text, TouchableOpacity } from 'react-native'
import type { Post } from '@apex/types'
import { lexicalToText } from '@/lib/richtext'

interface PostCardProps {
  post: Post
  onPress?: () => void
  onDelete?: () => void
}

export function PostCard({ post, onPress, onDelete }: PostCardProps) {
  const excerpt = lexicalToText(post.content).slice(0, 120)
  const authorEmail =
    post.author && typeof post.author === 'object' ? post.author.email : null

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white border border-gray-200 rounded-xl p-4 mb-3"
      activeOpacity={0.7}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 mr-3">
          <Text className="text-base font-semibold text-gray-900" numberOfLines={1}>
            {post.title}
          </Text>
          {excerpt ? (
            <Text className="text-sm text-gray-500 mt-1" numberOfLines={2}>
              {excerpt}
            </Text>
          ) : null}
          <View className="flex-row items-center mt-2 gap-3">
            {authorEmail ? (
              <Text className="text-xs text-gray-400">{authorEmail}</Text>
            ) : null}
            {post.publishedAt ? (
              <View className="bg-green-100 px-2 py-0.5 rounded-full">
                <Text className="text-xs text-green-700 font-medium">Published</Text>
              </View>
            ) : (
              <View className="bg-gray-100 px-2 py-0.5 rounded-full">
                <Text className="text-xs text-gray-500 font-medium">Draft</Text>
              </View>
            )}
          </View>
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
