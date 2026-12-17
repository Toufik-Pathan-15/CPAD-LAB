import { useState } from "react";
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

interface Props {
  onSubmit: (name: string, feedback: string) => void;
}

export default function FeedbackForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");

  const submitFeedback = () => {
    if (!name.trim() || !feedback.trim()) {
      return;
    }

    onSubmit(name.trim(), feedback.trim());
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Share Your Feedback</Text>

      <Text style={styles.label}>Student Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter student name"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Your Feedback</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Write your feedback here..."
        value={feedback}
        onChangeText={setFeedback}
        multiline
        textAlignVertical="top"
      />

      <Pressable style={styles.button} onPress={submitFeedback}>
        <Text style={styles.buttonText}>Submit Feedback</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  heading: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginTop: 12,
    marginBottom: 7,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
    color: "#172033",
  },
  textArea: {
    height: 120,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});