import { View, Text, Button, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { logout } from '@apex/api'

export default function HomeScreen() {
  async function handleLogout() {
    await logout()
    router.replace('/(auth)/login')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
})
