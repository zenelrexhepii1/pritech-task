import { useTask } from '@/context/TasksContext';
import { formatDateTime } from '@/utils/customFunctions';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TaskDetailsScreen() {
  const { data, handleDeleteTask } = useTask();
  const { id } = useLocalSearchParams();
  const find_task = data.find(task => task.id === (id as any));

  const isCompleted = find_task?.status === 'completed';

  const handleRemoveTask = () => {
    handleDeleteTask(find_task?.id);
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 8,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={30} color="black" />
        </TouchableOpacity>
        <Pressable onPress={handleRemoveTask}>
          <Ionicons name="trash-outline" size={30} color="#EF4444" />
        </Pressable>
      </View>
      <View style={styles.wrapper}>
        <Text style={styles.taskTitle}>{find_task?.title}</Text>
        <Text style={styles.taskDescription}>{find_task?.description}</Text>
        <View style={[styles.badge, isCompleted ? styles.completed : styles.notCompleted]}>
          <Text style={styles.text}>{isCompleted ? 'Completed' : 'Not Completed'}</Text>
        </View>
        <Text style={styles.date}>{formatDateTime(find_task?.created_date as any)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 100,
    paddingLeft: 25,
    paddingRight: 25,
  },
  wrapper: {
    flex: 1,
    paddingTop: 40,
    flexDirection: 'column',
    gap: 16,
  },
  taskTitle: {
    color: '#000',
    fontSize: 40,
    fontWeight: 'bold',
  },
  taskDescription: {
    fontSize: 16,
    color: '#000',
  },
  date: {
    fontSize: 14,
  },
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  completed: {
    backgroundColor: '#d1fae5',
  },
  notCompleted: {
    backgroundColor: '#fee2e2',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
});
