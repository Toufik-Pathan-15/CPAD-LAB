
import { useState } from 'react';

import {
  KeyboardTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export const COLORS = {
  blue: '#1555ED',
  darkBlue: '#123B85',
  green: '#00C99A',
  background: '#F7F9FC',
  text: '#252B35',
  grey: '#7B8492',
  border: '#DDE2E9',
  white: '#FFFFFF',
};

export function CarPoolLogo() {
  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoIcon}>
        <Ionicons
          name="car-sport"
          size={55}
          color={COLORS.blue}
        />
        <View style={styles.greenDot} />
      </View>

      <Text style={styles.logoText}>
        CarPool<Text style={{ color: COLORS.green }}>X</Text>
      </Text>
    </View>
  );
}

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function PrimaryButton({
  title,
  onPress,
  icon,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={styles.primaryButton}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>

      {icon && (
        <Ionicons
          name={icon}
          size={20}
          color={COLORS.white}
        />
      )}
    </TouchableOpacity>
  );
}

interface AuthInputProps {
  icon: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
}

export function AuthInput({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
}: AuthInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.inputContainer}>
      <Ionicons
        name={icon}
        size={19}
        color="#687386"
      />

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9299A4"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry && !visible}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />

      {secureTextEntry && (
        <TouchableOpacity
          onPress={() => setVisible(!visible)}
        >
          <Ionicons
            name={visible ? 'eye-outline' : 'eye-off-outline'}
            size={19}
            color="#777"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },

  logoIcon: {
    position: 'relative',
  },

  greenDot: {
    position: 'absolute',
    width: 11,
    height: 11,
    backgroundColor: COLORS.green,
    borderRadius: 10,
    right: 1,
    top: 17,
  },

  logoText: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.darkBlue,
    marginTop: -8,
    letterSpacing: -1,
  },

  primaryButton: {
    width: '100%',
    height: 49,
    backgroundColor: COLORS.blue,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 12,
  },

  buttonText: {
    fontSize: 14,
    color: COLORS.white,
    fontWeight: 'bold',
  },

  inputContainer: {
    width: '100%',
    height: 47,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    borderRadius: 11,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
    gap: 10,
  },

  input: {
    flex: 1,
    height: 45,
    fontSize: 12,
    color: COLORS.text,
  },
});
