import * as Yup from 'yup';

export const createTaskValidationsSchema = Yup.object().shape({
  title: Yup.string().required('Required'),
  description: Yup.string().required('Required!'),
  status: Yup.string().required('Status is required'),
});
