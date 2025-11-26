import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function Index() {
  const router = useRouter();
  const isAuthenticated = useSelector((s: any) => s.auth?.isAuthenticated);

  useEffect(() => {
    // Redirect based on auth state
    if (isAuthenticated) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator />
      <Text style={{ marginTop: 12, color: '#666' }}>Preparing app...</Text>
    </View>
  );
}
