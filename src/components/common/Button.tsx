import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

export const Button: React.FC = () => {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.button} onPress={() => router.push('/create')}>
      <Ionicons name="add" size={30} color="#fff" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 100,
    shadowColor: '#2563EB',
    width: 70,
    height: 70,
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
    gap: 8,
  },
});
