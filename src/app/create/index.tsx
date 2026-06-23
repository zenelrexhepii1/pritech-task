import { Input } from '@/components/common/Input';
import { TaskStatusDropdown } from '@/components/common/TaskStatusDropdown';
import { useTask } from '@/context/TasksContext';
import { TaskData } from '@/interfaces/task/task_data';
import { createTaskValidationsSchema } from '@/utils/validations/createTaskValidations';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateScreen() {
  const router = useRouter();
  const { handleCreateTask } = useTask();

  const handleSubmit = (data: TaskData) => {
    handleCreateTask(data);
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.header}>
        <View
          style={{
            flexDirection: 'column',
            alignItems: 'flex-end',
            paddingBottom: 8,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={30} color="black" />
          </TouchableOpacity>
        </View>
        <Text style={styles.text}>Create</Text>
      </View>
      <View style={styles.form}>
        <Formik
          initialValues={{
            title: '',
            description: '',
            status: 'completed',
          }}
          validationSchema={createTaskValidationsSchema}
          onSubmit={(values, { resetForm }) => {
            handleSubmit(values);
            resetForm();
          }}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
            <ScrollView>
              <View style={styles.inputWrapper}>
                <Input
                  label="Task Title"
                  placeholder="Task Title"
                  value={values.title}
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  error={touched.title ? errors.title : undefined}
                />
              </View>
              <View style={styles.inputWrapper}>
                <Input
                  label="Task description"
                  placeholder="Task description"
                  value={values.description}
                  onChangeText={handleChange('description')}
                  onBlur={handleBlur('description')}
                  error={touched.description ? errors.description : undefined}
                  multiline
                />
              </View>
              <View style={styles.inputWrapper}>
                <TaskStatusDropdown
                  value={values.status as any}
                  onChange={val => setFieldValue('status', val)}
                />
              </View>
              <View style={{ paddingTop: 25 }}>
                <TouchableOpacity style={styles.button} onPress={() => handleSubmit()}>
                  <Text style={{ color: '#fff', fontSize: 20, fontWeight: '600' }}>
                    Create Task
                  </Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#fefcfb',
    flex: 1,
    padding: 25,
  },
  header: {
    paddingTop: 5,
  },
  text: {
    fontSize: 50,
    fontWeight: 'bold',
  },
  form: {
    paddingTop: 50,
    paddingBottom: 50,
  },
  inputWrapper: {
    flex: 1,
  },
  button: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3B82F6',
    borderRadius: 14,
    height: 55,
  },
});
