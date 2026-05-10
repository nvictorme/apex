import { ScrollView, Text } from 'react-native'
import { Stack, router } from 'expo-router'
import { useCreatePost } from '@apex/api'
import type { CreatePostData } from '@apex/api'
import { PostForm } from '@/components/custom'

export default function NewPostScreen() {
  const createPost = useCreatePost()

  async function handleSubmit(data: CreatePostData) {
    await createPost.mutateAsync(data)
    router.back()
  }

  return (
    <>
      <Stack.Screen options={{ title: 'New Post' }} />
      <ScrollView
        className="flex-1 bg-gray-50"
        contentContainerStyle={{ padding: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="text-sm text-gray-500 mb-6">
          Write a new post. Toggle Published to make it visible.
        </Text>
        <PostForm
          onSubmit={handleSubmit}
          submitLabel="Create Post"
          loading={createPost.isPending}
        />
      </ScrollView>
    </>
  )
}
