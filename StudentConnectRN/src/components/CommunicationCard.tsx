import { Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  onSend: (message: string) => void;
}

export default function CommunicationCard({ onSend }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Child to Parent Communication</Text>

      <Text style={styles.description}>
        Click the button below to send a message to the parent component.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => onSend("Hello Parent! Message received from Child Component.")}
      >
        <Text style={styles.buttonText}>Send Message to Parent</Text>
      </Pressable>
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
    fontSize: 17,
    fontWeight: "bold",
    color: "#2563EB",
  },
  description: {
    color: "#64748B",
    marginTop: 10,
    lineHeight: 21,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});