import { StyleSheet, Text, Keyboard, TouchableWithoutFeedback, ActivityIndicator } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { useState } from 'react'

import { useAuth } from '@/context/AuthContext'
import ThemedView from '@/components/ThemedView'
import ThemedText from '@/components/ThemedText'
import Spacer from '@/components/Spacer'
import ThemedButton from '@/components/ThemedButton'
import ThemedTextInput from "@/components/ThemedTextInput"

const Login = () => {
  const { login } = useAuth()
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await login(email, password)
      if (!res.ok) {
        setError(res.message || 'Login failed')
      } else {
        // ✅ redirect to dashboard (or home)
        router.replace('/(dashboards)')
      }
    } catch (err: any) {
      setError(err.message || 'Unexpected error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <Spacer />
        <ThemedText title style={styles.title}>
          Login to Your Account
        </ThemedText>

        <Spacer />
        <ThemedTextInput
          style={{ marginBottom: 20, width: "80%" }}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <ThemedTextInput
          style={{ marginBottom: 20, width: "80%" }}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error && (
          <ThemedText style={{ color: 'red', marginBottom: 10 }}>
            {error}
          </ThemedText>
        )}

        <ThemedButton onPress={handleSubmit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: '#f2f2f2' }}>Login</Text>
          )}
        </ThemedButton>

        <Spacer height={100} />
        <Link href="/(auth)/register" replace>
          <ThemedText style={{ textAlign: "center" }}>
            Register instead
          </ThemedText>
        </Link>
      </ThemedView>
    </TouchableWithoutFeedback>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: {
    textAlign: "center",
    fontSize: 18,
    marginBottom: 30
  }
})
