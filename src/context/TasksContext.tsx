import { TaskStatus } from '@/enums/taskStatusEnum';
import { useAsyncStorage } from '@/hooks/useAsyncStorage';
import { TaskContextProps } from '@/interfaces/component_interfaces';
import { TaskData } from '@/interfaces/task/task_data';
import { createContext, FC, useContext, useMemo, useState } from 'react';

interface TaskContextType {
  data: any[];
  filteredTasks: any[];
  isLoading: boolean;
  isSearchTask: string;
  status: string;
  handleCreateTask: (data: TaskData) => void;
  handleCompleteTask: (id: number | string) => void;
  handleDeleteTask: (id: number | string) => void;
  handleSearchTask: (text: string) => void;
  handleFilterTasks: (value: string) => void;
}

const TaskContext = createContext({} as TaskContextType);

const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used inside taskContextProvider!');
  return context;
};

const TaskContextProvider: FC<TaskContextProps> = ({ children }) => {
  const [data, setData] = useAsyncStorage<TaskData[]>('tasks', []);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSearchTask, setIsSearchTask] = useState('');
  const [status, setStatus] = useState<'All' | 'completed' | 'not_completed'>('All');

  const filteredTasks = useMemo(() => {
    const search = (isSearchTask || '').toLowerCase();

    return data.filter((task: any) => {
      const matchSearch = task.title?.toLowerCase().includes(search);

      const matchStatus = status === TaskStatus.ALL ? true : task.status === status;

      return matchSearch && matchStatus;
    });
  }, [data, isSearchTask, status]);

  const handleCreateTask = (task: TaskData) => {
    setData((prev: any) => [
      ...prev,
      {
        id: Date.now().toString(),
        title: task.title,
        description: task.description,
        status: task.status,
        created_date: new Date().toISOString(),
      },
    ]);
  };

  const handleCompleteTask = (id: number | string) => {
    setData((prev: any) =>
      prev.map((task: any) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'completed' ? 'not_completed' : 'completed',
            }
          : task,
      ),
    );
  };

  const handleDeleteTask = (id: number | string) => {
    setData((prev: any) => {
      return prev.filter((task: TaskData) => task.id !== id);
    });
  };

  const handleSearchTask = (text: string) => {
    setIsSearchTask(text);
  };

  const handleFilterTasks = (value: string) => {
    setStatus(value as any);
  };

  return (
    <TaskContext.Provider
      value={{
        data,
        isLoading,
        isSearchTask,
        filteredTasks,
        status,
        handleCreateTask,
        handleCompleteTask,
        handleDeleteTask,
        handleSearchTask,
        handleFilterTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export { TaskContextProvider, useTask };
