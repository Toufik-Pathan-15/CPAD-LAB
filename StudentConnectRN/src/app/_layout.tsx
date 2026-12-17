import { Stack } from "expo-router";
import { FeedbackProvider } from "../context/FeedbackContext";

export default function RootLayout() {
  return (
    <FeedbackProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2563EB",
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#F5F7FB",
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: "Student Connect" }}
        />
        <Stack.Screen
          name="profile"
          options={{ title: "Student Profile" }}
        />
        <Stack.Screen
          name="feedback"
          options={{ title: "Student Feedback" }}
        />
        <Stack.Screen
          name="summary"
          options={{ title: "Feedback Summary" }}
        />
      </Stack>
    </FeedbackProvider>
  );
}