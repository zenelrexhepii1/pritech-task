import { TaskStatus } from '@/@types/taskStatus';
import { Ionicons } from '@expo/vector-icons';
import { ReactNode } from 'react';
import { TextInputProps, ViewStyle } from 'react-native';

export interface TaskContextProps {
  children: ReactNode;
}

export interface TaskCardProps {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdDate: string;
  onDelete?: () => void;
  onToggleDone?: () => void;
  style?: ViewStyle;
}

export interface InputProps extends TextInputProps {
  label: string;
  description?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
}

export interface TaskStatusDropdownProps {
  isDisplayAll?: boolean;
  value: TaskStatus;
  onChange: (value: TaskStatus) => void;
  label?: string;
}
