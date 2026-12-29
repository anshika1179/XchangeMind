import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SPACING } from '../../constants/theme';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export default function RegisterScreen({ navigation }) {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      await register(name.trim(), email.trim(), password, college.trim());
    } catch (error) {
      Alert.alert('Registration Failed', error.response?.data?.message || 'Unable to register');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join XchangeMind</Text>
      <Text style={styles.subtitle}>Create your student skill-exchange profile</Text>

      <Input label="Full Name" placeholder="Full Name" value={name} onChangeText={setName} />
      <Input label="College / University" placeholder="College / University" value={college} onChangeText={setCollege} />
      <Input
        label="Email"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Input
        label="Password"
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Create Account" onPress={handleRegister} style={styles.button} />
      <Button
        title="Back to Sign In"
        variant="secondary"
        onPress={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.charcoal,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
  },
  button: {
    marginBottom: SPACING.md,
  },
});
