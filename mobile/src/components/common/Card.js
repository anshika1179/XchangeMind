import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.charcoalLight,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.charcoalBorder,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
});
