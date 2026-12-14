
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

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
    AuthInput,
    CarPoolLogo,
    COLORS,
    PrimaryButton,
} from '../../components/AuthUI';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        'Missing Information',
        'Please enter your email/phone and password.'
      );
      return;
    }

    // Demo login: no backend authentication yet.
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <CarPoolLogo />

        <View style={styles.heading}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>
            Login to continue your journey
          </Text>
        </View>

        <View style={styles.form}>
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

          <TouchableOpacity
            style={styles.forgot}
            onPress={() =>
              Alert.alert(
                'Forgot Password',
                'Password recovery will be implemented later.'
              )
            }
          >
            <Text style={styles.link}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <PrimaryButton
            title="Login"
            onPress={handleLogin}
          />

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert(
                'Google Login',
                'Google authentication is not connected yet.'
              )
            }
          >
            <Text style={styles.googleIcon}>G</Text>
            <Text style={styles.socialText}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.socialButton}
            onPress={() =>
              Alert.alert(
                'Apple Login',
                'Apple authentication is not connected yet.'
              )
            }
          >
            <Ionicons name="logo-apple" size={19} color="#000" />
            <Text style={styles.socialText}>
              Continue with Apple
            </Text>
          </TouchableOpacity>

          <View style={styles.bottomText}>
            <Text style={styles.normalText}>
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() => router.push('/(auth)/signup')}
            >
              <Text style={styles.link}> Sign-Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: 25,
    paddingVertical: 30,
  },

  heading: {
    marginTop: 25,
    marginBottom: 25,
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

  form: {
    width: '100%',
  },

  forgot: {
    alignSelf: 'flex-end',
    marginTop: -5,
    marginBottom: 5,
  },

  link: {
    color: COLORS.blue,
    fontSize: 12,
    fontWeight: 'bold',
  },

  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#CED3DA',
  },

  orText: {
    marginHorizontal: 15,
    fontSize: 11,
    color: '#777',
  },

  socialButton: {
    height: 46,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },

  googleIcon: {
    color: '#4285F4',
    fontWeight: 'bold',
    fontSize: 19,
  },

  socialText: {
    color: '#30343B',
    fontSize: 12,
  },

  bottomText: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },

  normalText: {
    color: '#555',
    fontSize: 12,
  },
});
