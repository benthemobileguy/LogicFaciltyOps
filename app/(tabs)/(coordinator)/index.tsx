/**
 * Coordinator Dashboard Screen
 * Placeholder - will be built in Phase 7
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/common';
import { useAuth } from '@/services/hooks/useAuth';
import { colors, typography, spacing } from '@/theme';

export default function CoordinatorDashboardScreen() {
  const { userData } = useAuth();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text style={styles.greeting}>Welcome, Coordinator {userData?.displayName}!</Text>
        <Text style={styles.message}>Your dashboard will appear here.</Text>
        <Text style={styles.note}>
          This screen will be built in Phase 7: Coordinator Dashboard
        </Text>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.xl,
  },
  card: {
    alignItems: 'center',
    padding: spacing['2xl'],
  },
  greeting: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text.primary,
    marginBottom: spacing.base,
    textAlign: 'center',
  },
  message: {
    fontSize: typography.fontSize.base,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  note: {
    fontSize: typography.fontSize.sm,
    color: colors.text.tertiary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
