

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

import { BLUE } from '../../../components/RideUI';

const profileOptions = [
  {
    title: 'Personal Information',
    icon: 'person-outline' as const,
  },
  {
    title: 'My Vehicles',
    icon: 'car-outline' as const,
  },
  {
    title: 'Payment Methods',
    icon: 'card-outline' as const,
  },
  {
    title: 'Settings',
    icon: 'settings-outline' as const,
  },
  {
    title: 'Help & Support',
    icon: 'help-circle-outline' as const,
  },
];

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>My Profile</Text>

      <View style={styles.profileCard}>
        <Ionicons
          name="person-circle"
          size={85}
          color={BLUE}
        />

        <Text style={styles.name}>User Name</Text>

        <Text style={styles.email}>user@example.com</Text>

        <Text style={styles.verified}>✓ Verified User</Text>
      </View>

      <Text style={styles.sectionTitle}>Account</Text>

      {profileOptions.map(item => (
        <TouchableOpacity
          key={item.title}
          style={styles.option}
          onPress={() => {
            if (item.title === 'Settings') {
              router.push('/(tabs)/profile/settings');
            } else {
              Alert.alert(
                item.title,
                'This section will be implemented later.'
              );
            }
          }}
        >
          <Ionicons
            name={item.icon}
            size={21}
            color={BLUE}
          />

          <Text style={styles.optionText}>{item.title}</Text>

          <Ionicons
            name="chevron-forward"
            size={19}
            color="#8993A3"
          />
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.logout}
        onPress={() =>
          Alert.alert('Logout', 'Demo logout selected.')
        }
      >
        <Ionicons name="log-out-outline" size={20} color="#E34C4C" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    padding: 18,
  },

  title: {
    color: '#17233D',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 20,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 22,
    alignItems: 'center',
    marginBottom: 25,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17233D',
    marginTop: 7,
  },

  email: {
    color: '#87909F',
    fontSize: 11,
    marginTop: 5,
  },

  verified: {
    color: '#15965E',
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 8,
  },

  sectionTitle: {
    color: '#17233D',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 12,
  },

  option: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 12,
  },

  optionText: {
    flex: 1,
    fontSize: 12,
    color: '#26344D',
    fontWeight: '600',
  },

  logout: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 11,
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
    marginBottom: 30,
  },

  logoutText: {
    color: '#E34C4C',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
