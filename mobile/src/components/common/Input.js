import React from 'react';
import { Text, TextInput, StyleSheet } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export default function Input({ label, style, ...props }) {
  return (
    <>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={COLORS.textSecondary}
        accessibilityLabel={label || props.placeholder}
        style={[styles.input, style]}
        {...props}
      />
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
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
