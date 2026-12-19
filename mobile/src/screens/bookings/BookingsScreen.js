import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { COLORS, SPACING } from '../../constants/theme';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

export default function BookingsScreen() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  const loadBookings = () => {
    api
      .get('/bookings')
      .then((res) => setBookings(res.data))
      .catch(() => setBookings([]));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirm = async (id) => {
    try {
      await api.patch(`/bookings/${id}/confirm`);
      loadBookings();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Could not confirm booking');
    }
  };

  const handleCancel = async (id) => {
    try {
      await api.patch(`/bookings/${id}/cancel`);
      loadBookings();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Could not cancel booking');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Sessions</Text>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const isTeacher = item.teacherId === user?.id;
          const isPending = item.bookingStatus === 'pending';
          const canCancel = item.bookingStatus !== 'cancelled' && item.bookingStatus !== 'completed';

          return (
            <Card>
              <Text style={styles.title}>{item.skillId?.skillName || 'Learning Session'}</Text>
              <Text style={styles.meta}>
                Status: {item.bookingStatus} • Payment: {item.paymentStatus}
              </Text>
              <View style={styles.actions}>
                {isTeacher && isPending && (
                  <Button
                    title="Confirm"
                    onPress={() => handleConfirm(item._id)}
                    style={styles.actionBtn}
                  />
                )}
                {canCancel && (
                  <Button
                    title="Cancel"
                    variant="secondary"
                    onPress={() => handleCancel(item._id)}
                    style={styles.actionBtn}
                  />
                )}
              </View>
            </Card>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>No bookings yet.</Text>}
      />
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
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.cream,
    marginBottom: SPACING.xs,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  actionBtn: {
    flex: 1,
  },
  empty: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});
