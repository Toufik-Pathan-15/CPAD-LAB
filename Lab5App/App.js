
import React, { useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  Pressable,
  Switch,
  Alert,
  StyleSheet
} from "react-native";

import Slider from "@react-native-community/slider";

export default function App() {

  // State variables
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [volume, setVolume] = useState(50);
  const [confirmed, setConfirmed] = useState(false);

  // Submit button event
  const handleSubmit = () => {

    if (name.trim() === "") {
      Alert.alert("Validation Error", "Please enter your name.");
      return;
    }

    if (!confirmed) {
      Alert.alert("Validation Error", "Please confirm your information.");
      return;
    }

    Alert.alert(
      "Profile Submitted",
      "Name: " + name +
      "\nFeedback: " + (feedback || "Not provided") +
      "\nNotifications: " + (notifications ? "Enabled" : "Disabled") +
      "\nVolume: " + Math.round(volume) + "%"
    );
  };

  // Reset button event
  const handleReset = () => {
    setName("");
    setFeedback("");
    setNotifications(false);
    setVolume(50);
    setConfirmed(false);

    Alert.alert("Reset", "All fields have been reset.");
  };

  return (
    <SafeAreaView style={styles.screen}>

      <ScrollView contentContainerStyle={styles.container}>

        {/* Application Heading */}
        <Text style={styles.heading}>
          Profile & Preferences
        </Text>

        <Text style={styles.subtitle}>
          Cross Platform App Development - Lab 5
        </Text>

        <View style={styles.card}>

          {/* Name Input */}
          <Text style={styles.label}>Enter Name</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />

          {/* Feedback Input */}
          <Text style={styles.label}>Feedback</Text>

          <TextInput
            style={[styles.input, styles.feedbackInput]}
            placeholder="Enter your feedback"
            value={feedback}
            onChangeText={setFeedback}
            multiline={true}
            numberOfLines={4}
          />

          {/* Notification Switch */}
          <View style={styles.row}>
            <Text style={styles.label}>
              Enable Notifications
            </Text>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
            />
          </View>

          <Text style={styles.status}>
            Notifications: {notifications ? "ON" : "OFF"}
          </Text>

          {/* Volume Slider */}
          <Text style={styles.label}>
            Volume: {Math.round(volume)}%
          </Text>

          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            step={1}
            value={volume}
            onValueChange={setVolume}
            minimumTrackTintColor="#2563EB"
            maximumTrackTintColor="#CBD5E1"
            thumbTintColor="#153A70"
          />

          {/* Confirmation Checkbox */}
          <Pressable
            style={styles.checkboxRow}
            onPress={() => setConfirmed(!confirmed)}
          >
            <Text style={styles.checkbox}>
              {confirmed ? "☑" : "☐"}
            </Text>

            <Text style={styles.label}>
              I confirm the information
            </Text>
          </Pressable>

          {/* Submit and Reset Buttons */}
          <View style={styles.buttonRow}>

            <Pressable
              style={styles.submitButton}
              onPress={handleSubmit}
            >
              <Text style={styles.buttonText}>
                Submit
              </Text>
            </Pressable>

            <Pressable
              style={styles.resetButton}
              onPress={handleReset}
            >
              <Text style={styles.buttonText}>
                Reset
              </Text>
            </Pressable>

          </View>

        </View>

        <Text style={styles.footer}>
          Developed using React Native
        </Text>

      </ScrollView>

    </SafeAreaView>
  );
}

// Application styling
const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: "#EAF2FF"
  },

  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center"
  },

  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#153A70",
    textAlign: "center"
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 22
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    elevation: 5,
    gap: 12
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#153A70"
  },

  input: {
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 9,
    padding: 12,
    fontSize: 15,
    backgroundColor: "#FFFFFF"
  },

  feedbackInput: {
    height: 95,
    textAlignVertical: "top"
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap"
  },

  status: {
    color: "#64748B",
    fontSize: 13
  },

  slider: {
    width: "100%",
    height: 40
  },

  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },

  checkbox: {
    fontSize: 25,
    color: "#2563EB"
  },

  buttonRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 12
  },

  submitButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 9,
    alignItems: "center"
  },

  resetButton: {
    flex: 1,
    backgroundColor: "#475569",
    padding: 15,
    borderRadius: 9,
    alignItems: "center"
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold"
  },

  footer: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 20
  }

});
