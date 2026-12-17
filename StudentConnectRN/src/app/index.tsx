import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import CommunicationCard from "../components/CommunicationCard";
import StudentCard from "../components/StudentCard";
import { Student } from "../types/student";

export default function HomeScreen() {
  const [student, setStudent] = useState<Student>({
    name: "",
    rollNumber: "",
    department: "",
  });

  const [parentMessage, setParentMessage] = useState("");

  const updateStudent = (field: keyof Student, value: string) => {
    setStudent((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const openProfile = () => {
    if (
      !student.name.trim() ||
      !student.rollNumber.trim() ||
      !student.department.trim()
    ) {
      Alert.alert("Required Fields", "Please enter all student details.");
      return;
    }

    router.push({
      pathname: "/profile",
      params: {
        name: student.name,
        rollNumber: student.rollNumber,
        department: student.department,
      },
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome to Student Connect</Text>
        <Text style={styles.subtitle}>
          Data Communication Between Multiple Screens
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Student Details</Text>

        <Text style={styles.label}>Student Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter student name"
          value={student.name}
          onChangeText={(value) => updateStudent("name", value)}
        />

        <Text style={styles.label}>Roll Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter roll number"
          value={student.rollNumber}
          onChangeText={(value) => updateStudent("rollNumber", value)}
        />

        <Text style={styles.label}>Department</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter department"
          value={student.department}
          onChangeText={(value) => updateStudent("department", value)}
        />

        <Pressable style={styles.button} onPress={openProfile}>
          <Text style={styles.buttonText}>View Student Profile →</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Task 1: Parent to Child</Text>
      <StudentCard student={student} />

      <Text style={styles.sectionTitle}>Task 2: Child to Parent</Text>
      <CommunicationCard onSend={setParentMessage} />

      {parentMessage !== "" && (
        <View style={styles.messageBox}>
          <Text style={styles.messageTitle}>Message Received by Parent</Text>
          <Text style={styles.message}>{parentMessage}</Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Task 4: Feedback Application</Text>
        <Text style={styles.subtitle}>
          Share your experience and submit your feedback.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push("/feedback")}
        >
          <Text style={styles.buttonText}>Open Feedback Screen →</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 18,
    paddingBottom: 35,
  },
  header: {
    backgroundColor: "#2563EB",
    padding: 22,
    borderRadius: 16,
    marginBottom: 20,
  },
  welcome: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 7,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172033",
    marginBottom: 12,
    marginTop: 12,
  },
  label: {
    fontSize: 14,
    color: "#334155",
    fontWeight: "600",
    marginTop: 12,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 10,
    padding: 13,
    fontSize: 15,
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
  messageBox: {
    backgroundColor: "#DCFCE7",
    borderRadius: 12,
    padding: 16,
    marginTop: 15,
  },
  messageTitle: {
    color: "#166534",
    fontWeight: "bold",
    fontSize: 15,
  },
  message: {
    color: "#166534",
    marginTop: 8,
  },
});