
import { useState } from 'react';

import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { router } from 'expo-router';

import {
    AuthInput,
    CarPoolLogo,
    COLORS,
    PrimaryButton,
} from '../../components/AuthUI';

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = () => {
    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        'Missing Information',
        'Please complete all fields.'
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        'Invalid Password',
        'Password must contain at least 6 characters.'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Password Mismatch',
        'Password and Confirm Password must match.'
      );
      return;
    }

    Alert.alert(
      'Registration Successful',
      'Your demo account has been created.',
      [
        {
          text: 'Continue',
          onPress: () => router.replace('/(tabs)'),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <CarPoolLogo />

        <View style={styles.heading}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join our carpooling community
          </Text>
        </View>

        <AuthInput
          icon="person-outline"
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />

        <AuthInput
          icon="mail-outline"
          placeholder="Email or Phone Number"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <AuthInput
          icon="lock-closed-outline"
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <AuthInput
          icon="lock-closed-outline"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
        />

        <PrimaryButton
          title="Sign-Up"
          onPress={handleSignUp}
        />

        <View style={styles.bottomText}>
          <Text style={styles.normalText}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => router.replace('/(auth)/login')}
          >
            <Text style={styles.link}> Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 25,
    paddingVertical: 30,
  },

  heading: {
    marginTop: 22,
    marginBottom: 23,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#17233D',
  },

  subtitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
  },

  bottomText: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
  },

  normalText: {
    fontSize: 12,
    color: '#555',
  },

  link: {
    fontSize: 12,
    color: COLORS.blue,
    fontWeight: 'bold',
  },
});
