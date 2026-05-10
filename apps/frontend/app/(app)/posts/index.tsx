import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Alert } from 'react-native'
import { Stack, router } from 'expo-router'
import { usePosts, useDeletePost } from '@apex/api'
import { usePostsStore } from '@/stores/postsStore'
import { PostCard } from '@/components/custom'

export default function PostsListScreen() {
  const { page, limit } = usePostsStore()
  const { data, isLoading, isError, refetch } = usePosts({ page, limit })
  const deletePost = useDeletePost()

  function confirmDelete(id: number, title: string) {
    Alert.alert('Delete Post', `Remove "${title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deletePost.mutate(id),
      },
    ])
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Posts',
          headerRight: () => (
            <TouchableOpacity
              onPress={() => router.push('/(app)/posts/new')}
              className="mr-2 bg-blue-600 px-3 py-1.5 rounded-lg"
            >
              <Text className="text-white text-sm font-semibold">+ New</Text>
            </TouchableOpacity>
          ),
        }}
      />

      {isLoading ? (
        <View className="flex-1 items-center justify-center bg-gray-50">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : isError ? (
        <View className="flex-1 items-center justify-center bg-gray-50 px-6">
          <Text className="text-gray-500 mb-4 text-center">Failed to load posts</Text>
          <TouchableOpacity onPress={() => refetch()} className="bg-blue-600 px-5 py-3 rounded-xl">
            <Text className="text-white font-medium">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={data?.docs}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 80 }}
          className="bg-gray-50"
          renderItem={({ item }) => (
            <PostCard
              post={item}
              onPress={() => router.push(`/(app)/posts/${item.id}`)}
              onDelete={() => confirmDelete(item.id, item.title)}
            />
          )}
          ListHeaderComponent={
            <Text className="text-sm text-gray-400 mb-3">
              {data?.totalDocs ?? 0} post{data?.totalDocs !== 1 ? 's' : ''}
            </Text>
          }
          ListEmptyComponent={
            <View className="items-center py-16">
              <Text className="text-gray-400 text-base">No posts yet</Text>
              <TouchableOpacity
                onPress={() => router.push('/(app)/posts/new')}
                className="mt-4 bg-blue-600 px-5 py-3 rounded-xl"
              >
                <Text className="text-white font-medium">Create First Post</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </>
  )
}
