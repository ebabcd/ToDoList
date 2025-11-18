import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  FlatList
} from "react-native";
import Task from "./components/TaskCard/Task";

export default function Index() {
  const [task, setTask] = useState("");
  const [taskItems, setTaskItems] = useState<
    { text: string; completed: boolean }[]
  >([]);
  const [taskCounter, setTaskCounter] = useState(0);

  const handleAddTask = () => {
    if (!task.trim()) return;

    Keyboard.dismiss();

    setTaskItems([...taskItems, { text: task, completed: false }]);
    setTaskCounter(taskCounter + 1);
    setTask("");
  };

  const toggleTask = (index: number) => {
    const itemsCopy = [...taskItems];
    itemsCopy[index].completed = !itemsCopy[index].completed;

    // Sayaç güncelle
    if (itemsCopy[index].completed) {
      setTaskCounter(taskCounter - 1);
    } else {
      setTaskCounter(taskCounter + 1);
    }

    setTaskItems(itemsCopy);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Yapılacaklar: {taskCounter}</Text>

      <FlatList
        style={{ marginTop: 20 }}
        data={taskItems}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => toggleTask(index)}>
            <Task text={item.text} completed={item.completed} />
          </TouchableOpacity>
        )}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
        style={styles.writeTaskWrapper}
      >
        <TextInput
          style={styles.input}
          placeholder="Yapılacak..."
          placeholderTextColor="#888"
          value={task}
          onChangeText={(text) => setTask(text)}
        />

        <TouchableOpacity onPress={handleAddTask} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Kaydet</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0E1A20",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  sectionTitle: {
    fontSize: 40,
    fontWeight: "900",
    color: "#FF9500",
    alignSelf: "flex-start",
  },

  writeTaskWrapper: {
    position: "absolute",
    bottom: 20,
    width: "90%",
    alignSelf: "center",
    backgroundColor: "#2C3A40",
    padding: 20,
    borderRadius: 20,
  },

  input: {
    color: "#fff",
    fontSize: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#777",
    marginBottom: 20,
  },

  saveButton: {
    width: "100%",
    backgroundColor: "#6B6B6B",
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: "center",
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
