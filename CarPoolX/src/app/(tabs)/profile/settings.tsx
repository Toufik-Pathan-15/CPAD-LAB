

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const settingsOptions = [
  {
    title: 'Notifications',
    icon: 'notifications-outline' as const,
  },
  {
    title: 'Privacy',
    icon: 'shield-checkmark-outline' as const,
  },
  {
    title: 'Change Password',
    icon: 'lock-closed-outline' as const,
  },
  {
    title: 'Terms and Conditions',
    icon: 'document-text-outline' as const,
  },
  {
    title: 'About CarPoolX',
    icon: 'information-circle-outline' as const,
  },
];

export default function SettingsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={23} color="#1555ED" />
        </TouchableOpacity>

        <Text style={styles.title}>Settings</Text>

        <View style={{ width: 23 }} />
      </View>

      {settingsOptions.map(item => (
        <TouchableOpacity
          key={item.title}
          style={styles.option}
          onPress={() =>
            Alert.alert(
              item.title,
              `${item.title} settings selected.`
            )
          }
        >
          <Ionicons
            name={item.icon}
            size={21}
            color="#1555ED"
          />

          <Text style={styles.optionText}>{item.title}</Text>

          <Ionicons
            name="chevron-forward"
            size={19}
            color="#8993A3"
          />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    padding: 18,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 25,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#17233D',
  },

  option: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 11,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  optionText: {
    flex: 1,
    fontSize: 13,
    color: '#26344D',
    fontWeight: '600',
  },
});
