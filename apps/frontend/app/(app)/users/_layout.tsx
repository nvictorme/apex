import { Stack } from 'expo-router'

export default function UsersLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#ffffff' },
        headerTintColor: '#111827',
        headerShadowVisible: false,
        headerBackTitle: 'Back',
      }}
    />
  )
}
