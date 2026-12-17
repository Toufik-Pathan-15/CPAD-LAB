import { router } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import FeedbackForm from "../components/FeedbackForm";
import { useFeedback } from "../context/FeedbackContext";

export default function FeedbackScreen() {
  const { confirmation } = useFeedback();

  const submitFeedback = (name: string, feedback: string) => {
    router.push({
      pathname: "/summary",
      params: {
        studentName: name,
        feedback: feedback,
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Feedback</Text>
        <Text style={styles.subtitle}>
          We value your suggestions and opinions.
        </Text>
      </View>

      {confirmation !== "" && (
        <View style={styles.confirmation}>
          <Text style={styles.confirmationText}>
            ✓ {confirmation}
          </Text>
        </View>
      )}

      <FeedbackForm onSubmit={submitFeedback} />

      <Text style={styles.footer}>
        Student Connect • Feedback Application
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 18,
  },
  header: {
    backgroundColor: "#2563EB",
    padding: 22,
    borderRadius: 15,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#DBEAFE",
    marginTop: 8,
  },
  confirmation: {
    backgroundColor: "#DCFCE7",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  confirmationText: {
    color: "#166534",
    fontWeight: "bold",
  },
  footer: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 25,
    marginBottom: 20,
  },
});