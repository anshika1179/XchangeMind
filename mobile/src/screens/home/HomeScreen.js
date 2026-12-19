import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SPACING } from '../../constants/theme';
import Card from '../../components/common/Card';

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Welcome back, {user?.name || 'Student'}</Text>
      <Text style={styles.tagline}>Exchange Skills. Expand Minds.</Text>

      <Card>
        <Text style={styles.cardTitle}>Intelligent Skill Matching</Text>
        <Text style={styles.cardBody}>
          Discover peers who can teach what you want to learn, and share your own expertise.
        </Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>New Teacher Boost</Text>
        <Text style={styles.cardBody}>
          New teachers keep 100% of eligible introductory session earnings with 0% commission.
        </Text>
      </Card>

      <Card>
        <Text style={styles.cardTitle}>Verified Reviews & Rewards</Text>
        <Text style={styles.cardBody}>
          Earn 2%–5% discount rewards on your next paid booking after submitting verified reviews.
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.charcoal,
  },
  content: {
    padding: SPACING.lg,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  tagline: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  cardBody: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
});
