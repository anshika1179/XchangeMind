import React from 'react';
import { TextInput, Text, StyleSheet, View } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';

export default function Input({ style, label, accessibilityLabel, ...props }) {
  const field = (
    <TextInput
      placeholderTextColor={COLORS.textSecondary}
      style={[styles.input, style]}
      accessibilityLabel={accessibilityLabel || label || props.placeholder}
      {...props}
    />
  );
  if (!label) return field;
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      {field}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { color: COLORS.cream, fontSize: 14, fontWeight: '600', marginBottom: SPACING.xs },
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
