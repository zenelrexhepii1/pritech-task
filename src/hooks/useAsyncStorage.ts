import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export const useAsyncStorage = <T>(
  key: string,
  initialValue: T[] = [],
): [T[], React.Dispatch<React.SetStateAction<T[]>>, boolean] => {
  const [data, setData] = useState<T[]>(initialValue);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    handleLoadData();
  }, [key]);

  useEffect(() => {
    if (!loading) {
      handleSaveData();
    }
  }, [data, loading, key]);

  const handleLoadData = async () => {
    try {
      const stored = await AsyncStorage.getItem(key);

      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Load error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveData = async () => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.log('Save error:', error);
    }
  };

  return [data, setData, loading];
};
