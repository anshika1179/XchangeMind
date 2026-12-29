import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../../services/api';
import { COLORS, SPACING } from '../../constants/theme';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

export default function SkillsScreen() {
  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState([]);
  const [tab, setTab] = useState('all'); // 'all' | 'matches' | 'add'

  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState('');
  const [sessionPrice, setSessionPrice] = useState('0');
  const [sessionDuration, setSessionDuration] = useState('60');

  const loadData = () => {
    api
      .get('/skills')
      .then((res) => setSkills(res.data))
      .catch(() => setSkills([]));
    api
      .get('/skills/matches')
      .then((res) => setMatches(res.data))
      .catch(() => setMatches([]));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddSkill = async () => {
    if (!skillName.trim() || !category.trim()) {
      Alert.alert('Missing Info', 'Please enter skill name and category.');
      return;
    }
    try {
      await api.post('/skills', {
        skillName: skillName.trim(),
        category: category.trim(),
        sessionPrice: Number(sessionPrice) || 0,
        sessionDuration: Number(sessionDuration) || 60,
      });
      setSkillName('');
      setCategory('');
      setSessionPrice('0');
      setTab('all');
      loadData();
      Alert.alert('Added', 'Your teaching skill is now live.');
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Could not add skill');
    }
  };

  const handleBook = async (skill) => {
    try {
      await api.post('/bookings', {
        teacherId: skill.teacherId?._id || skill.teacherId,
        skillId: skill._id,
        sessionDate: new Date(Date.now() + 86400000).toISOString(),
        startTime: '18:00',
        duration: skill.sessionDuration || 60,
      });
      Alert.alert('Booked', `Session request sent for ${skill.skillName}.`);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Could not create booking');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Skills & Matching</Text>

      <View style={styles.tabs}>
        <Button
          title="All Skills"
          variant={tab === 'all' ? 'primary' : 'secondary'}
          onPress={() => setTab('all')}
          style={styles.tabBtn}
        />
        <Button
          title="Matches"
          variant={tab === 'matches' ? 'primary' : 'secondary'}
          onPress={() => setTab('matches')}
          style={styles.tabBtn}
        />
        <Button
          title="+ Add"
          variant={tab === 'add' ? 'primary' : 'secondary'}
          onPress={() => setTab('add')}
          style={styles.tabBtn}
        />
      </View>

      {tab === 'add' && (
        <View>
          <Input label="Skill Name" placeholder="Skill Name (e.g. React Native)" value={skillName} onChangeText={setSkillName} />
          <Input label="Category" placeholder="Category (e.g. Mobile Dev)" value={category} onChangeText={setCategory} />
          <Input
            label="Session Price (₹)"
            placeholder="Session Price (₹)"
            value={sessionPrice}
            onChangeText={setSessionPrice}
            keyboardType="numeric"
          />
          <Input
            label="Duration (minutes)"
            placeholder="Duration (minutes)"
            value={sessionDuration}
            onChangeText={setSessionDuration}
            keyboardType="numeric"
          />
          <Button title="Publish Teaching Skill" onPress={handleAddSkill} />
        </View>
      )}

      {tab === 'all' && (
        <FlatList
          data={skills}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card>
              <Text style={styles.title}>{item.skillName}</Text>
              <Text style={styles.meta}>
                {item.category} • {item.experienceLevel} • ₹{item.sessionPrice} ({item.sessionDuration}m)
              </Text>
              <Button
                title="Book Session"
                variant="secondary"
                onPress={() => handleBook(item)}
                style={styles.bookBtn}
              />
            </Card>
          )}
          ListEmptyComponent={<Text style={styles.empty}>No skills listed yet.</Text>}
        />
      )}

      {tab === 'matches' && (
        <FlatList
          data={matches}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <Card>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.meta}>
                Teaches: {(item.teachSkills || []).join(', ') || 'N/A'}
              </Text>
              {item.college ? <Text style={styles.meta}>{item.college}</Text> : null}
            </Card>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              No matches yet. Add skills you want to learn in your Profile tab.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.charcoal,
    padding: SPACING.lg,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.cream,
    marginBottom: SPACING.md,
  },
  tabs: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  tabBtn: {
    flex: 1,
    paddingHorizontal: SPACING.sm,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  bookBtn: {
    marginTop: SPACING.xs,
  },
  empty: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});
