import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import { Stack, router, useLocalSearchParams } from 'expo-router'
import { useUser, useUpdateUser } from '@apex/api'
import { UserForm } from '@/components/custom'

export default function EditUserScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const userId = Number(id)
  const { data: user, isLoading, isError } = useUser(userId)
  const updateUser = useUpdateUser()

  async function handleSubmit({ email, password }: { email: string; password: string }) {
    const data: { email?: string; password?: string } = { email }
    if (password) data.password = password
    await updateUser.mutateAsync({ id: userId, ...data })
    router.back()
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Edit User' }} />

      {isLoading ? (
        <View className="flex-1 items-center justify-center bg-gray-50">
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : isError || !user ? (
        <View className="flex-1 items-center justify-center bg-gray-50 px-6">
          <Text className="text-gray-500 text-center">User not found</Text>
        </View>
      ) : (
        <ScrollView
          className="flex-1 bg-gray-50"
          contentContainerStyle={{ padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text className="text-sm text-gray-500 mb-6">
            Update this user&apos;s email or set a new password.
          </Text>
          <UserForm
            initialEmail={user.email}
            onSubmit={handleSubmit}
            submitLabel="Save Changes"
            loading={updateUser.isPending}
            requirePassword={false}
          />
        </ScrollView>
      )}
    </>
  )
}
