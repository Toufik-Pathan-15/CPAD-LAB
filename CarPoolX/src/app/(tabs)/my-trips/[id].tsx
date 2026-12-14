

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import {
    BLUE,
    GREEN,
    rides,
} from '../../../components/RideUI';

export default function TripDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const ride = rides.find(item => item.id === id);

  if (!ride) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Trip not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.blueText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={23} color={BLUE} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Trip Details</Text>

        <Ionicons name="share-social-outline" size={21} color={BLUE} />
      </View>

      {/* Route */}

      <View style={styles.card}>
        <Text style={styles.route}>
          {ride.from} → {ride.to}
        </Text>

        <Text style={styles.subtitle}>
          {ride.time} • {ride.date}
        </Text>

        <View style={styles.divider} />

        {/* Driver */}

        <Text style={styles.sectionTitle}>
          Driver Information
        </Text>

        <View style={styles.driverRow}>
          <Ionicons
            name="person-circle"
            size={48}
            color={BLUE}
          />

          <View>
            <Text style={styles.driverName}>
              {ride.driver}
            </Text>

            <Text style={styles.verified}>
              ✓ Verified Driver
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Vehicle */}

        <Text style={styles.sectionTitle}>Vehicle Details</Text>

        <View style={styles.infoRow}>
          <Ionicons name="car-outline" size={22} color={BLUE} />
          <Text style={styles.infoText}>{ride.car}</Text>
        </View>

        <View style={styles.divider} />

        {/* Pickup */}

        <Text style={styles.sectionTitle}>Pickup Location</Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="location"
            size={21}
            color={GREEN}
          />
          <View>
            <Text style={styles.infoText}>{ride.from} Station</Text>
            <Text style={styles.subtitle}>8:30 AM</Text>
          </View>
        </View>

        {/* Drop */}

        <Text style={[styles.sectionTitle, { marginTop: 18 }]}>
          Drop Location
        </Text>

        <View style={styles.infoRow}>
          <Ionicons
            name="location"
            size={21}
            color="#EF5555"
          />
          <View>
            <Text style={styles.infoText}>{ride.to}</Text>
            <Text style={styles.subtitle}>Estimated arrival</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Cost */}

        <View style={styles.infoRow}>
          <Text style={styles.infoText}>Available Seats</Text>
          <Text style={styles.infoText}>{ride.seats}</Text>
        </View>

        <View style={[styles.infoRow, { marginTop: 15 }]}>
          <Text style={styles.infoText}>Cost per person</Text>
          <Text style={styles.price}>₹{ride.price}</Text>
        </View>
      </View>

      {/* Request Seat */}

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Seat Requested',
            'Your seat request has been submitted successfully!'
          )
        }
      >
        <Text style={styles.buttonText}>Request Seat</Text>
      </TouchableOpacity>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    padding: 17,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
    marginTop: 10,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17233D',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 17,
    elevation: 2,
  },

  route: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#173B79',
  },

  subtitle: {
    fontSize: 11,
    color: '#8993A3',
    marginTop: 5,
  },

  divider: {
    height: 1,
    backgroundColor: '#E8EDF3',
    marginVertical: 16,
  },

  sectionTitle: {
    color: '#17233D',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  driverName: {
    fontSize: 13,
    color: '#26344D',
    fontWeight: 'bold',
  },

  verified: {
    color:GREEN,
    fontSize: 11,
    marginTop: 5,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  infoText: {
    color: '#26344D',
    fontSize: 12,
    fontWeight: '600',
  },

  price: {
    fontSize: 17,
    color: BLUE,
    fontWeight: 'bold',
  },

  blueText: {
    color: BLUE,
    marginTop: 12,
  },

  button: {
    height: 49,
    backgroundColor: BLUE,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
