/**
 * Tabs Layout
 * Role-based bottom tab navigation
 */

import { Tabs, Redirect } from 'expo-router';
import { useAuth } from '@/services/hooks/useAuth';
import { LoadingSpinner } from '@/components/common';
import { colors } from '@/theme';

export default function TabsLayout() {
  const { user, userData, loading, isAdmin, isCoordinator, isMember } = useAuth();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user || !userData) {
    return <Redirect href="/(auth)/login" />;
  }

  // Member sees: My Tasks, Profile
  if (isMember) {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray[400],
          headerShown: true,
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="(member)"
          options={{
            title: 'My Tasks',
            tabBarLabel: 'Tasks',
            headerTitle: 'My Tasks',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarLabel: 'Profile',
          }}
        />
        {/* Hide other role tabs */}
        <Tabs.Screen name="(coordinator)" options={{ href: null }} />
        <Tabs.Screen name="(admin)" options={{ href: null }} />
      </Tabs>
    );
  }

  // Coordinator sees: Dashboard, Assign Tasks, Profile
  if (isCoordinator) {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray[400],
          headerShown: true,
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="(coordinator)"
          options={{
            title: 'Dashboard',
            tabBarLabel: 'Dashboard',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarLabel: 'Profile',
          }}
        />
        {/* Hide other role tabs */}
        <Tabs.Screen name="(member)" options={{ href: null }} />
        <Tabs.Screen name="(admin)" options={{ href: null }} />
      </Tabs>
    );
  }

  // Admin sees: Dashboard, Sessions, Manage, Profile
  if (isAdmin) {
    return (
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray[400],
          headerShown: true,
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Tabs.Screen
          name="(admin)"
          options={{
            title: 'Admin',
            tabBarLabel: 'Admin',
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarLabel: 'Profile',
          }}
        />
        {/* Hide other role tabs */}
        <Tabs.Screen name="(member)" options={{ href: null }} />
        <Tabs.Screen name="(coordinator)" options={{ href: null }} />
      </Tabs>
    );
  }

  // Fallback: redirect to login
  return <Redirect href="/(auth)/login" />;
}
