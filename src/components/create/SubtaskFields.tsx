import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { SubtaskDraft } from '@/src/utils/taskValidation';

type SubtaskFieldsProps = {
  subtasks: SubtaskDraft[];
  onChange: (subtasks: SubtaskDraft[]) => void;
};

export const SubtaskFields = ({ subtasks, onChange }: SubtaskFieldsProps) => {
  const handleTitleChange = (index: number, title: string) => {
    const next = subtasks.map((item, i) =>
      i === index ? { ...item, title } : item
    );
    onChange(next);
  };

  const handleAdd = () => {
    onChange([...subtasks, { title: '', completed: false }]);
  };

  const handleRemove = (index: number) => {
    onChange(subtasks.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Subtasks</Text>
      {subtasks.map((subtask, index) => (
        <View key={`subtask-${index}`} style={styles.row}>
          <TextInput
            style={styles.input}
            value={subtask.title}
            onChangeText={(text) => handleTitleChange(index, text)}
            placeholder={`Subtask ${index + 1}`}
            accessibilityLabel={`Subtask ${index + 1} title`}
          />
          <Pressable
            style={styles.removeButton}
            onPress={() => handleRemove(index)}
            accessibilityRole="button"
            accessibilityLabel={`Remove subtask ${index + 1}`}
          >
            <Text style={styles.removeLabel}>Remove</Text>
          </Pressable>
        </View>
      ))}
      <Pressable
        style={styles.addButton}
        onPress={handleAdd}
        accessibilityRole="button"
        accessibilityLabel="Add subtask"
      >
        <Text style={styles.addLabel}>+ Add subtask</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    backgroundColor: '#FFF',
  },
  removeButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  removeLabel: {
    fontSize: 13,
    color: '#C0392B',
  },
  addButton: {
    minHeight: 44,
    justifyContent: 'center',
  },
  addLabel: {
    fontSize: 15,
    color: '#2F6BFF',
    fontWeight: '600',
  },
});
