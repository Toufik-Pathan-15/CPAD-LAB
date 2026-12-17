import { router, useLocalSearchParams } from "expo-router";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function StudentProfileScreen() {
  const { name, rollNumber, department } = useLocalSearchParams<{
    name: string;
    rollNumber: string;
    department: string;
  }>();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {(name || "S").charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={styles.title}>Student Profile</Text>
      <Text style={styles.subtitle}>
        Student information received successfully.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Student Name</Text>
        <Text style={styles.value}>{name}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Roll Number</Text>
        <Text style={styles.value}>{rollNumber}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Department</Text>
        <Text style={styles.value}>{department}</Text>
      </View>

      <View style={styles.success}>
        <Text style={styles.successText}>
          ✓ Data transferred using navigation parameters.
        </Text>
      </View>

      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>← Back to Home</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 22,
    alignItems: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },
  title: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#172033",
    marginTop: 18,
  },
  subtitle: {
    color: "#64748B",
    marginTop: 7,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderRadius: 15,
    padding: 20,
    marginTop: 25,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  label: {
    color: "#64748B",
    fontSize: 13,
  },
  value: {
    color: "#172033",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginVertical: 18,
  },
  success: {
    backgroundColor: "#DCFCE7",
    padding: 15,
    borderRadius: 10,
    marginTop: 18,
    width: "100%",
  },
  successText: {
    color: "#166534",
    fontWeight: "600",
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
  },
});