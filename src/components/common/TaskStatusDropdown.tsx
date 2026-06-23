import { TaskStatusDropdownProps } from '@/interfaces/component_interfaces';
import { Ionicons } from '@expo/vector-icons';
import { usePathname } from 'expo-router';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

export const TaskStatusDropdown: React.FC<TaskStatusDropdownProps> = ({
  value,
  isDisplayAll = false,
  onChange,
  label = 'Status',
}) => {
  const options: { label: string; value: any; color: string; isDisplay?: boolean }[] = [
    { label: 'All', value: 'All', color: '#dddd', isDisplay: isDisplayAll },
    { label: 'Completed', value: 'completed', color: '#10B981' },
    { label: 'Not Completed', value: 'not_completed', color: '#3B82F6' },
  ];

  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const selected = options.find(o => o.value === value);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <Pressable onPress={() => setOpen(true)} style={styles.select}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={[styles.dot, { backgroundColor: selected?.color }]} />
          <Text style={styles.selectedText}>
            {selected?.value === 'not_completed' ? 'Not Completed' : selected?.value}
          </Text>
        </View>

        <Ionicons name="chevron-down" size={18} color="#6B7280" />
      </Pressable>

      <Modal visible={open} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <View style={styles.modal}>
            <Text style={styles.title}>Select Status</Text>

            {options.map(item => {
              const active = item.value === value;

              return (
                <View                       key={item.value}>
                  {item.isDisplay !== false && (
                    <Pressable
                      onPress={() => {
                        onChange(item.value);
                        setOpen(false);
                      }}
                      key={"button-" + item.value}
                      style={[styles.item, active && styles.activeItem]}
                    >
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={[styles.dot, { backgroundColor: item.color }]} />

                        <Text style={[styles.itemText, active && styles.activeText]}>
                          {item.label}
                        </Text>
                      </View>

                      {active && <Ionicons name="checkmark" size={18} color="#10B981" />}
                    </Pressable>
                  )}
                </View>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    color: '#111827',
  },

  select: {
    height: 52,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  selectedText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modal: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },

  item: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  activeItem: {
    backgroundColor: '#F3F4F6',
  },

  itemText: {
    fontSize: 14,
    color: '#111827',
  },

  activeText: {
    fontWeight: '700',
  },
});
