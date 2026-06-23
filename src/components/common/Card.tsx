import { TaskCardProps } from '@/interfaces/component_interfaces';
import { formatDateTime } from '@/utils/customFunctions';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const statusConfig = {
  todo: { label: 'To Do', color: '#F59E0B', bg: '#FEF3C7' },
  not_completed: { label: 'Not Completed', color: '#3B82F6', bg: '#DBEAFE' },
  completed: { label: 'Completed', color: '#10B981', bg: '#D1FAE5' },
};

export const TaskCard: React.FC<TaskCardProps> = ({
  id,
  title,
  description,
  status,
  createdDate,
  onDelete,
  onToggleDone,
  style,
}) => {
  const isDone = status === 'completed';
  const config = statusConfig[status];

  return (
    <Pressable onPress={() => router.push(`/task/${id}` as any)}>
      <View style={[styles.card, style, isDone && styles.doneCard]}>
        <View style={styles.header}>
          <Pressable onPress={onToggleDone} style={styles.titleRow}>
            <View style={[styles.checkbox, isDone && styles.checkboxDone]}>
              {isDone && <Ionicons name="checkmark" size={14} color="#fff" />}
            </View>

            <Text style={[styles.title, isDone && styles.doneText]} numberOfLines={1}>
              {title}
            </Text>
          </Pressable>
          <View style={[styles.badge, { backgroundColor: config?.bg }]}>
            <Text style={[styles.badgeText, { color: config?.color }]}>{config?.label}</Text>
          </View>
        </View>
        <Text style={[styles.description]}>{description}</Text>

        <View style={styles.footer}>
          <Text style={styles.date}>{formatDateTime(createdDate)}</Text>

          <Pressable
            onPress={onDelete}
            style={({ pressed }) => [styles.deleteBtn, pressed && styles.pressed]}
          >
            <Ionicons name="trash-outline" size={18} color="#EF4444" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    marginVertical: 8,

    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  doneCard: {
    backgroundColor: '#F9FAFB',
    opacity: 0.9,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  checkboxDone: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },

  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    flex: 1,
  },

  doneText: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },

  description: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 12,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  date: {
    fontSize: 11,
    color: '#9CA3AF',
  },

  deleteBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
});
