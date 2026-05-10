import { ScrollView, Text } from 'react-native'
import { Stack, router } from 'expo-router'
import { useCreateUser } from '@apex/api'
import { UserForm } from '@/components/custom'

export default function NewUserScreen() {
  const createUser = useCreateUser()

  async function handleSubmit({ email, password }: { email: string; password: string }) {
    await createUser.mutateAsync({ email, password })
    router.back()
  }

  return (
    <>
      <Stack.Screen options={{ title: 'New User' }} />
      <ScrollView
        className="flex-1 bg-gray-50"
        contentContainerStyle={{ padding: 20 }}
        keyboardShouldPersistTaps="handled"
      >
        <Text className="text-sm text-gray-500 mb-6">
          Create a new user account with an email and password.
        </Text>
        <UserForm
          onSubmit={handleSubmit}
          submitLabel="Create User"
          loading={createUser.isPending}
          requirePassword
        />
      </ScrollView>
    </>
  )
}
