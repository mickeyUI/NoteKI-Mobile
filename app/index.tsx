import { useState } from "react";
import {
  View, // Container component for layout
  Text, // Component for displaying text
  TextInput, // Component for user text input
  Button, // Button component
  ScrollView, // Scrollable container for lists
  TouchableOpacity, // Pressable component for touch interactions
  Modal, // Modal dialog component
  StyleSheet, // Utility for creating styles
} from "react-native";

export default function Index() {
  type Note = {
    id: number;
    title: string;
    content: string;
  };
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isvisable, setVisablility] = useState(false);

  const handleSave = () => {
    const newNote = { id: Date.now(), title, content };
    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
    setVisablility(false);
  };
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={{ fontSize: 30, top: 10 }}>Notes</Text>
        <ScrollView style={{ flex: 1 }}>
          {notes.length > 0 &&
            notes.map((note) => (
              <View key={note.id} style={styles.notes}>
                <Text>{note.title}</Text>
                <Text>{note.content}</Text>
              </View>
            ))}
        </ScrollView>
      </View>

      <Modal visible={isvisable}>
        <View style={styles.modal}>
          <Text>title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            style={{ backgroundColor: "white" }}
          ></TextInput>
          <Text>content</Text>
          <TextInput
            multiline
            value={content}
            onChangeText={setContent}
            style={{ backgroundColor: "white", height: 100 }}
          ></TextInput>
          <Button title="save" onPress={() => handleSave()}></Button>
        </View>
      </Modal>

      <View style={styles.box2}>
        <Button title="ADD NOTE" onPress={() => setVisablility(true)}></Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "lightgreen",
    flex: 1,
  },
  modal: {
    height: 500,
    width: 300,
    backgroundColor: "lightblue",
  },
  box: {
    backgroundColor: "",
    flex: 1,
    alignItems: "center",
  },
  box2: {
    backgroundColor: "",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  notes: {
    backgroundColor: "lightblue",
  },
});
