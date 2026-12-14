
import { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { router } from 'expo-router';

import {
  BLUE,
  RideCard,
  rides,
} from '../../../components/RideUI';

export default function MyTripsScreen() {
  const [selectedTab, setSelectedTab] = useState<
    'Upcoming' | 'Past'
  >('Upcoming');

  const filteredRides = rides.filter(
    ride => ride.status === selectedTab
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 25 }}
    >
      <Text style={styles.title}>My Trips</Text>

      {/* Upcoming and Past Tabs */}

      <View style={styles.toggleContainer}>
        {(['Upcoming', 'Past'] as const).map(tab => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.toggleButton,
              selectedTab === tab && styles.activeButton,
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.toggleText,
                selectedTab === tab && styles.activeText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Ride List */}

      {filteredRides.length > 0 ? (
        filteredRides.map(ride => (
          <RideCard
            key={ride.id}
            ride={ride}
            onPress={() =>
              router.push({
                pathname: '/(tabs)/my-trips/[id]',
                params: { id: ride.id },
              })
            }
          />
        ))
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No trips found</Text>
          <Text style={styles.emptyText}>
            Your {selectedTab.toLowerCase()} trips will appear here.
          </Text>
        </View>
      )}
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
    fontSize: 23,
    fontWeight: 'bold',
    color: '#17233D',
    marginTop: 10,
    marginBottom: 22,
  },

  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#E8EBF0',
    padding: 4,
    borderRadius: 10,
    marginBottom: 20,
  },

  toggleButton: {
    flex: 1,
    padding: 11,
    alignItems: 'center',
    borderRadius: 8,
  },

  activeButton: {
    backgroundColor: BLUE,
  },

  toggleText: {
    color: '#596477',
    fontWeight: 'bold',
    fontSize: 12,
  },

  activeText: {
    color: '#FFFFFF',
  },

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 30,
    alignItems: 'center',
    marginTop: 20,
  },

  emptyTitle: {
    color: '#17233D',
    fontSize: 16,
    fontWeight: 'bold',
  },

  emptyText: {
    color: '#87909F',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
});
