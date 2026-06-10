import { useState } from 'react';
import { useRouter } from 'expo-router';
import { ApiClientError } from '@/src/api/types';
import {
  CreateTaskForm,
  type CreateTaskFormValues,
} from '@/src/components/create/CreateTaskForm';
import { useCreateTask } from '@/src/hooks/useCreateTask';

export default function CreateTaskScreen() {
  const router = useRouter();
  const { createTask } = useCreateTask();
  const [serverError, setServerError] = useState<string | null>(null);

  const handleClose = () => {
    router.back();
  };

  const handleSave = async (values: CreateTaskFormValues) => {
    setServerError(null);

    try {
      await createTask(values);
      router.back();
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 400) {
        setServerError(error.details[0]?.message ?? error.message);
      }
    }
  };

  return (
    <CreateTaskForm
      onSave={handleSave}
      onClose={handleClose}
      serverError={serverError}
    />
  );
}
