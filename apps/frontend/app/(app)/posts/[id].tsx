import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { usePost, useUpdatePost } from '@apex/api'
import type { UpdatePostData } from '@apex/api'
import { PostForm } from '@/components/custom'

export default function EditPostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const postId = Number(id)
  const { data: post, isLoading, isError } = usePost(postId)
  const updatePost = useUpdatePost()

  async function handleSubmit(data: UpdatePostData) {
    await updatePost.mutateAsync({ id: postId, ...data })
    router.back()
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Edit Post' }} />

      {isLoading ? (
        <View className="flex-1 items-center justify-center bg-gray-50">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : isError || !post ? (
        <View className="flex-1 items-center justify-center bg-gray-50 px-6">
          <Text className="text-gray-500 text-center">Post not found</Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1 bg-gray-50"
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <PostForm
            initialValues={{
              title: post.title,
              content: post.content,
              publishedAt: post.publishedAt,
            }}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            loading={updatePost.isPending}
          />
        </ScrollView>
      )}
    </>
  )
}
