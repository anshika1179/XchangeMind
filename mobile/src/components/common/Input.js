import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export default function Input({ style, ...props }) {
  return (
    <TextInput
      placeholderTextColor={COLORS.textSecondary}
      style={[styles.input, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.charcoalLight,
    color: COLORS.cream,
    borderWidth: 1,
    borderColor: COLORS.charcoalBorder,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    fontSize: 15,
    marginBottom: SPACING.md,
  },
});
