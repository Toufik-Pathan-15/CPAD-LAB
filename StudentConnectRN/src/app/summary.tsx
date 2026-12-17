import { router, useLocalSearchParams } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { useFeedback } from "../context/FeedbackContext";

export default function FeedbackSummaryScreen() {
  const { studentName, feedback } = useLocalSearchParams<{
    studentName: string;
    feedback: string;
  }>();

  const { setConfirmation } = useFeedback();

  const sendConfirmation = () => {
    setConfirmation(
      `Feedback from ${studentName} was submitted successfully!`
    );

    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.successIcon}>
        <Text style={styles.check}>✓</Text>
      </View>

      <Text style={styles.title}>Feedback Summary</Text>
      <Text style={styles.subtitle}>
        Your feedback has been received.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Student Name</Text>
        <Text style={styles.value}>{studentName}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Submitted Feedback</Text>
        <Text style={styles.feedback}>{feedback}</Text>
      </View>

      <View style={styles.successBox}>
        <Text style={styles.successText}>
          Feedback received successfully!
        </Text>
      </View>

      <Pressable style={styles.button} onPress={sendConfirmation}>
        <Text style={styles.buttonText}>
          Send Confirmation to Previous Screen
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
  },
  successIcon: {
    backgroundColor: "#DCFCE7",
    width: 75,
    height: 75,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  check: {
    color: "#16A34A",
    fontSize: 42,
    fontWeight: "bold",
  },
  title: {
    color: "#172033",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 20,
  },
  subtitle: {
    color: "#64748B",
    marginTop: 8,
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  label: {
    color: "#64748B",
    fontSize: 14,
  },
  value: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172033",
    marginTop: 7,
  },
  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 18,
  },
  feedback: {
    fontSize: 16,
    color: "#172033",
    lineHeight: 24,
    marginTop: 8,
  },
  successBox: {
    backgroundColor: "#DCFCE7",
    padding: 16,
    borderRadius: 10,
    width: "100%",
    marginTop: 20,
  },
  successText: {
    color: "#166534",
    fontWeight: "bold",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
});