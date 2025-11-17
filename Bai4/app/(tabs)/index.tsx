import React, { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList } from "react-native";
import styles from "./styles";

export default function App() {
  const [task, setTask] = useState<string>("");
  const [todos, setTodos] = useState<string[]>([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  };

  const removeTask = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do App</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập công việc..."
        value={task}
        onChangeText={setTask}
      />

      <Pressable style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Thêm việc</Text>
      </Pressable>

      <FlatList
        data={todos}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Pressable onPress={() => removeTask(index)}>
            <View style={styles.todoItem}>
              <Text style={styles.todoText}>{item}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có công việc nào</Text>
        }
      />
    </View>
  );
}
