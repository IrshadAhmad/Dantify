// src/app/_layout.tsx
import React from 'react'
import { Redirect, Slot } from 'expo-router'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { ActivityIndicator, View } from 'react-native'

const AuthGate = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#f4511e" />
      </View>
    )
  }

  if (!user) {
    // Redirect to login if not logged in
    return <Redirect href="/(auth)/login" />
  }

  // Logged in → render the current route (dashboard etc.)
  return <Slot />
}

const RootLayout = () => {
  return (
    <AuthProvider>
      <AuthGate />
    </AuthProvider>
  )
}

export default RootLayout
