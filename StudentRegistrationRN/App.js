
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

import {
  PaperProvider,
  Text,
  TextInput,
  Button,
  Card,
  Checkbox,
  RadioButton,
  ActivityIndicator,
  Divider
} from 'react-native-paper';

const theme = {
  colors: {
    primary: '#1565C0',
    secondary: '#03A9F4',
    background: '#F3F7FC'
  }
};

function RegistrationScreen() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [course, setCourse] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const registerStudent = () => {

    if (!name.trim() || !email.trim() ||
        !phone.trim() || !course.trim()) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      Alert.alert('Error', 'Please enter a valid email.');
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      Alert.alert('Error', 'Enter a valid 10-digit phone number.');
      return;
    }

    if (!accepted) {
      Alert.alert('Error', 'Please accept the terms and conditions.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        'Registration Successful',
        `Student Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nGender: ${gender}\nCourse: ${course}`
      );

    }, 1500);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setGender('Male');
    setCourse('');
    setAccepted(false);
  };

  return (
    <ScrollView style={styles.container}
      contentContainerStyle={styles.scrollContent}>

      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.title}>
          Student Registration
        </Text>

        <Text variant="bodyMedium" style={styles.subtitle}>
          Register yourself for the academic program
        </Text>
      </View>

      <Card style={styles.card}>
        <Card.Content>

          <Text variant="titleLarge" style={styles.sectionTitle}>
            Personal Information
          </Text>

          <TextInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            mode="outlined"
            left={<TextInput.Icon icon="account" />}
            style={styles.input}
          />

          <TextInput
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            left={<TextInput.Icon icon="email" />}
            style={styles.input}
          />

          <TextInput
            label="Phone Number"
            value={phone}
            onChangeText={setPhone}
            mode="outlined"
            keyboardType="phone-pad"
            maxLength={10}
            left={<TextInput.Icon icon="phone" />}
            style={styles.input}
          />

          <Divider style={styles.divider} />

          <Text variant="titleMedium">
            Gender
          </Text>

          <RadioButton.Group
            onValueChange={setGender}
            value={gender}
          >
            <View style={styles.radioRow}>
              <RadioButton value="Male" />
              <Text>Male</Text>

              <RadioButton value="Female" />
              <Text>Female</Text>
            </View>
          </RadioButton.Group>

          <TextInput
            label="Course"
            value={course}
            onChangeText={setCourse}
            mode="outlined"
            placeholder="Example: M.Tech Computer"
            left={<TextInput.Icon icon="book" />}
            style={styles.input}
          />

          <View style={styles.checkboxRow}>
            <Checkbox
              status={accepted ? 'checked' : 'unchecked'}
              onPress={() => setAccepted(!accepted)}
            />

            <Text onPress={() => setAccepted(!accepted)}>
              I accept the terms and conditions
            </Text>
          </View>

          {loading ? (
            <ActivityIndicator
              animating={true}
              size="large"
              color="#1565C0"
            />
          ) : (
            <Button
              mode="contained"
              icon="account-plus"
              onPress={registerStudent}
              style={styles.registerButton}
              contentStyle={styles.buttonContent}
            >
              Register Student
            </Button>
          )}

          <Button
            mode="outlined"
            onPress={resetForm}
            style={styles.resetButton}
          >
            Reset Form
          </Button>

        </Card.Content>
      </Card>

      <Text style={styles.footer}>
        Student Registration Application
      </Text>

    </ScrollView>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <RegistrationScreen />
    </PaperProvider>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3F7FC'
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 35
  },

  header: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20
  },

  title: {
    color: '#1565C0',
    fontWeight: 'bold'
  },

  subtitle: {
    color: '#666',
    marginTop: 8,
    textAlign: 'center'
  },

  card: {
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    elevation: 4
  },

  sectionTitle: {
    color: '#1565C0',
    marginBottom: 20,
    fontWeight: 'bold'
  },

  input: {
    marginBottom: 14,
    backgroundColor: '#FFFFFF'
  },

  divider: {
    marginVertical: 15
  },

  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15
  },

  registerButton: {
    marginTop: 15,
    borderRadius: 8
  },

  buttonContent: {
    height: 48
  },

  resetButton: {
    marginTop: 12
  },

  footer: {
    textAlign: 'center',
    marginTop: 20,
    color: '#777'
  }

});
