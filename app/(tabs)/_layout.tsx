import { Feather } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkMode } from '../../src/features/themeSlice';
import { getTheme } from '../../src/utils/theme';

function UserHeader() {
  const user = useSelector((s: any) => s.auth.user);
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);
  const dispatch = useDispatch();

  const handleToggleDarkMode = () => {
    dispatch(toggleDarkMode());
  };

  return (
    <View style={{ paddingRight: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <TouchableOpacity onPress={handleToggleDarkMode} style={{ padding: 4 }}>
        <Feather 
          name={isDarkMode ? 'sun' : 'moon'} 
          color={isDarkMode ? '#ffd700' : '#333'} 
          size={20} 
        />
      </TouchableOpacity>
    </View>
  );
}

export default function TabsLayout() {
  const isDarkMode = useSelector((s: any) => s.theme.isDarkMode);
  const theme = getTheme(isDarkMode);

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: theme.headerBackground,
          borderBottomColor: theme.border,
          borderBottomWidth: 1,
        },
        headerTintColor: theme.text,
        headerTitleStyle: {
          color: theme.text,
          fontSize: 18,
          fontWeight: '600',
        },
        headerRight: () => <UserHeader />,
        tabBarStyle: {
          backgroundColor: theme.surface,
          borderTopColor: theme.border,
          borderTopWidth: 1,
        },
        tabBarActiveTintColor: isDarkMode ? '#4a9eff' : '#007AFF',
        tabBarInactiveTintColor: theme.textSecondary,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Feather name="home" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'Favourites',
          tabBarIcon: ({ color, size }) => <Feather name="heart" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Feather name="user" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
