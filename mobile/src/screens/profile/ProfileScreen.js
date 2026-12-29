import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { COLORS, RADIUS, SPACING } from '../../constants/theme';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const GENDER_OPTIONS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Non-binary', value: 'non-binary' },
  { label: 'Prefer not to say', value: 'prefer-not-to-say' },
];

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const [college, setCollege] = useState('');
  const [about, setAbout] = useState('');
  const [gender, setGender] = useState('');
  const [averageRating, setAverageRating] = useState(5);
  const [teachSkills, setTeachSkills] = useState('');
  const [learnSkills, setLearnSkills] = useState('');
  const [showLearnSkills, setShowLearnSkills] = useState(false);

  useEffect(() => {
    api
      .get('/users/profile')
      .then((res) => {
        setCollege(res.data.college || '');
        setAbout(res.data.about || '');
        setGender(res.data.gender || '');
        setAverageRating(res.data.averageRating ?? 5);
        setTeachSkills((res.data.teachSkills || []).join(', '));
        const savedLearn = res.data.learnSkills || [];
        setLearnSkills(savedLearn.join(', '));
        if (savedLearn.length > 0) {
          setShowLearnSkills(true);
        }
      })
      .catch(() => {});
  }, []);

  const handleSave = async () => {
    try {
      const parseList = (str) =>
        str
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

      await api.put('/users/profile', {
        college: college.trim(),
        about: about.trim(),
        gender,
        teachSkills: parseList(teachSkills),
        learnSkills: parseList(learnSkills),
      });
      Alert.alert('Saved', 'Your profile has been updated.');
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Could not update profile');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Profile</Text>
      <Card>
        <Text style={styles.name}>{user?.name || 'Student'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.role}>
          Role: {user?.role || 'student'} • Rating: ★ {averageRating}
        </Text>
      </Card>

      <Text style={styles.sectionTitle}>About</Text>
      <Input
        label="About"
        placeholder="Tell peers about your background, interests, or teaching style"
        value={about}
        onChangeText={setAbout}
        multiline
        numberOfLines={3}
        style={styles.aboutInput}
      />

      <Text style={styles.sectionTitle}>Gender</Text>
      <View style={styles.chipRow}>
        {GENDER_OPTIONS.map((option) => {
          const selected = gender === option.value;
          return (
            <TouchableOpacity
              key={option.value}
              onPress={() => setGender(option.value)}
              accessibilityRole="button"
              accessibilityLabel={option.label}
              accessibilityState={{ selected }}
              style={[styles.chip, selected && styles.chipSelected]}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>Dual Skill Profile</Text>
      <Input label="College / University" placeholder="College / University" value={college} onChangeText={setCollege} />
      <Input
        label="Skills I Can Teach"
        placeholder="Skills I Can Teach (e.g. Python, SQL)"
        value={teachSkills}
        onChangeText={setTeachSkills}
      />

      <TouchableOpacity
        onPress={() => setShowLearnSkills((prev) => !prev)}
        style={styles.optionalToggle}
      >
        <Text style={styles.optionalToggleText}>
          {showLearnSkills ? '− Hide Skills I Want to Learn' : '+ Choose Skills I Want to Learn (Optional)'}
        </Text>
      </TouchableOpacity>

      {showLearnSkills && (
        <Input
          label="Skills I Want to Learn"
          placeholder="Skills I Want to Learn (e.g. UI/UX, React)"
          value={learnSkills}
          onChangeText={setLearnSkills}
        />
      )}

      <Button title="Save Profile" onPress={handleSave} style={styles.saveBtn} />
      <Button title="Sign Out" variant="secondary" onPress={logout} />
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
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.cream,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.cream,
    marginBottom: SPACING.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chip: {
    minHeight: 44,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.charcoalLight,
    borderWidth: 1,
    borderColor: COLORS.charcoalBorder,
  },
  chipSelected: {
    backgroundColor: COLORS.cream,
    borderColor: COLORS.cream,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  chipTextSelected: {
    color: COLORS.textOnCream,
    fontWeight: '600',
  },
  optionalToggle: {
    marginBottom: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  optionalToggleText: {
    fontSize: 14,
    color: COLORS.creamMuted,
    fontWeight: '600',
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  email: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  role: {
    fontSize: 13,
    color: COLORS.creamMuted,
  },
  saveBtn: {
    marginBottom: SPACING.md,
  },
  aboutInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
});
