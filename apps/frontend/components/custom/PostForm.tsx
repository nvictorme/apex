import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Switch } from 'react-native'
import type { CreatePostData, UpdatePostData } from '@apex/api'
import type { Post } from '@apex/types'
import { textToLexical, lexicalToText } from '@/lib/richtext'

interface PostFormProps {
  initialValues?: Partial<Pick<Post, 'title' | 'content' | 'publishedAt'>>
  onSubmit: (data: CreatePostData | UpdatePostData) => Promise<void>
  submitLabel: string
  loading?: boolean
}

export function PostForm({ initialValues, onSubmit, submitLabel, loading = false }: PostFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [content, setContent] = useState(lexicalToText(initialValues?.content))
  const [published, setPublished] = useState(!!initialValues?.publishedAt)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setError(null)
    if (!title.trim()) {
      setError('Title is required')
      return
    }
    try {
      await onSubmit({
        title: title.trim(),
        content: content.trim() ? textToLexical(content.trim()) : null,
        publishedAt: published ? new Date().toISOString() : null,
      })
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    }
  }

  return (
    <View className="gap-4">
      <View>
        <Text className="text-sm font-medium text-gray-700 mb-1.5">Title</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base bg-white text-gray-900"
          value={title}
          onChangeText={setTitle}
          placeholder="Post title"
        />
      </View>

      <View>
        <Text className="text-sm font-medium text-gray-700 mb-1.5">Content</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base bg-white text-gray-900"
          value={content}
          onChangeText={setContent}
          placeholder="Write your post content..."
          multiline
          numberOfLines={6}
          style={{ minHeight: 120, textAlignVertical: 'top' }}
        />
      </View>

      <View className="flex-row items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3">
        <Text className="text-sm font-medium text-gray-700">Published</Text>
        <Switch
          value={published}
          onValueChange={setPublished}
          trackColor={{ true: '#2563eb' }}
        />
      </View>

      {error ? <Text className="text-red-500 text-sm">{error}</Text> : null}

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={loading}
        className="bg-blue-600 rounded-xl py-4 items-center mt-2"
        activeOpacity={0.8}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-semibold text-base">{submitLabel}</Text>
        )}
      </TouchableOpacity>
    </View>
  )
}
