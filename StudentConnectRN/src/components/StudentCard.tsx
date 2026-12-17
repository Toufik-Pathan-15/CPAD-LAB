import { StyleSheet, Text, View } from "react-native";
import { Student } from "../types/student";

interface Props {
  student: Student;
}

export default function StudentCard({ student }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Student Information</Text>

      <Text style={styles.label}>Student Name</Text>
      <Text style={styles.value}>{student.name || "Not provided"}</Text>

      <Text style={styles.label}>Roll Number</Text>
      <Text style={styles.value}>
        {student.rollNumber || "Not provided"}
      </Text>

      <Text style={styles.label}>Department</Text>
      <Text style={styles.value}>
        {student.department || "Not provided"}
      </Text>

      <Text style={styles.note}>
        Data received from parent component using props.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2563EB",
    marginBottom: 14,
  },
  label: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#172033",
    marginTop: 3,
  },
  note: {
    color: "#16A34A",
    fontSize: 12,
    marginTop: 15,
  },
});