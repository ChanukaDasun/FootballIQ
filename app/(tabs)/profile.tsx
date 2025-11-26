import { useRouter } from 'expo-router';
import React from 'react';
import { Button, SafeAreaView, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../src/features/authSlice';
import { getTheme } from '../../src/utils/theme';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((s: any) => s.auth.user);
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  function handleLogout() {
    dispatch(logout());
    router.replace('/(auth)/login');
  }

  return (
    <SafeAreaView style={[{ flex: 1, padding: 16 }, { backgroundColor: theme.background }]}>
      <Text style={[{ fontSize: 20, fontWeight: '600' }, { color: theme.text }]}>Profile</Text>
      <Text style={[{ marginTop: 8 }, { color: theme.textSecondary }]}>{user ? `${user.name || user.email}` : 'Not signed in'}</Text>
      <View style={{ height: 12 }} />
      <Button title="Logout" onPress={handleLogout} color={isDarkMode ? '#4a9eff' : undefined} />
    </SafeAreaView>
  );
}
