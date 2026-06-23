import { Button } from '@/components/common';
import { TaskCard } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { TaskStatusDropdown } from '@/components/common/TaskStatusDropdown';
import { useTask } from '@/context/TasksContext';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const {
    filteredTasks,
    isSearchTask,
    status,
    handleCompleteTask,
    handleDeleteTask,
    handleSearchTask,
    handleFilterTasks,
  } = useTask();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.text}>Todos</Text>
      </View>
      <View style={{ paddingTop: 10 }}>
        <Input
          label=""
          placeholder="Search Task"
          value={isSearchTask}
          onChangeText={text => handleSearchTask(text)}
          style={{ flex: 1 }}
        />
        <TaskStatusDropdown
          label=""
          value={status as any}
          onChange={value => handleFilterTasks(value)}
          isDisplayAll={true}
        />
      </View>
      <View style={styles.tasksContainer}>
        {filteredTasks?.length > 0 ? (
          <FlatList
            data={filteredTasks}
            keyExtractor={item => item?.id}
            renderItem={task => (
              <TaskCard
                id={task.item.id}
                title={task.item.title}
                description={task.item.description}
                status={task?.item?.status}
                createdDate={task.item.created_date}
                onDelete={() => handleDeleteTask(task.item.id)}
                onToggleDone={() => handleCompleteTask(task.item.id)}
              />
            )}
          />
        ) : (
          <Text style={styles.emptyTasksTitle}>You have no tasks yet.</Text>
        )}
      </View>
      <View style={styles.button}>
        <Button />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fefcfb',
    flex: 1,
    padding: 25,
  },
  header: {
    paddingTop: 25,
  },
  text: {
    fontSize: 50,
    fontWeight: 'bold',
  },
  tasksContainer: {
    flex: 1,
    paddingTop: 30,
    paddingBottom: 30,
  },
  button: {
    position: 'absolute',
    bottom: 50,
    right: 25,
  },
  emptyTasksTitle: {
    color: '#000',
    fontSize: 30,
    paddingTop: 200,
    textAlign: 'center',
  },
});
