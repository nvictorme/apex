import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native'

interface UserFormValues {
  email: string
  password: string
}

interface UserFormProps {
  initialEmail?: string
  onSubmit: (data: UserFormValues) => Promise<void>
  submitLabel: string
  loading?: boolean
  requirePassword?: boolean
}

export function UserForm({
  initialEmail = '',
  onSubmit,
  submitLabel,
  loading = false,
  requirePassword = true,
}: UserFormProps) {
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setError(null)
    if (!email.trim()) {
      setError('Email is required')
      return
    }
    if (requirePassword && !password.trim()) {
      setError('Password is required')
      return
    }
    try {
      await onSubmit({ email: email.trim(), password })
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    }
  }

  return (
    <View className="gap-4">
      <View>
        <Text className="text-sm font-medium text-gray-700 mb-1.5">Email</Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base bg-white text-gray-900"
          value={email}
          onChangeText={setEmail}
          placeholder="user@example.com"
          autoCapitalize="none"
          keyboardType="email-address"
          autoComplete="email"
        />
      </View>

      <View>
        <Text className="text-sm font-medium text-gray-700 mb-1.5">
          {requirePassword ? 'Password' : 'New Password'}
        </Text>
        <TextInput
          className="border border-gray-300 rounded-xl px-4 py-3 text-base bg-white text-gray-900"
          value={password}
          onChangeText={setPassword}
          placeholder={requirePassword ? '••••••••' : 'Leave blank to keep current'}
          secureTextEntry
          autoComplete="new-password"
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
