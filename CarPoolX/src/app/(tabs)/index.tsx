
import { useState } from 'react';

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
  BLUE,
  RideCard,
  rides,
  SectionTitle
} from '../../components/RideUI';

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  const popularRoutes = [
    'Andheri → Powai',
    'BKC → Andheri',
    'Thane → Powai',
    'Vasai → Andheri',
  ];

  const openRide = (id: string) => {
    router.push({
      pathname: '/(tabs)/my-trips/[id]',
      params: { id },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 25 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}

      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning,</Text>
          <Text style={styles.username}>UserName</Text>
        </View>

        <View style={styles.headerIcons}>
          <TouchableOpacity>
            <Ionicons
              name="notifications-outline"
              size={23}
              color="#333"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile')}
          >
            <Ionicons
              name="person-circle-outline"
              size={27}
              color="#333"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}

      <View style={styles.searchBox}>
        <Ionicons
          name="search-outline"
          size={19}
          color="#777"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search by route, location or areas"
          placeholderTextColor="#9299A4"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Promotional Banner */}

      <View style={styles.banner}>
        <View style={{ flex: 1 }}>
          <Text style={styles.bannerTitle}>Share Rides</Text>
          <Text style={styles.bannerTitle}>Save Costs</Text>
          <Text style={styles.bannerTitle}>
            Help the Environment
          </Text>

          <Text style={styles.bannerCaption}>
            Better journeys start together!
          </Text>
        </View>

        <Ionicons
          name="car-sport"
          size={75}
          color={BLUE}
        />
      </View>

      {/* Upcoming Trips */}

      <SectionTitle
        title="Upcoming Trips"
        action="See All"
        onPress={() => router.push('/(tabs)/my-trips')}
      />

      {rides
        .filter(ride => ride.status === 'Upcoming')
        .slice(0, 1)
        .map(ride => (
          <RideCard
            key={ride.id}
            ride={ride}
            onPress={() => openRide(ride.id)}
          />
        ))}

      {/* Popular Routes */}

      <SectionTitle title="Popular Routes" />

      {popularRoutes
        .filter(route =>
          route.toLowerCase().includes(search.toLowerCase()) ||
          route.toLowerCase().includes(search.toLowerCase())
        )
        .map((route, index) => (
          <TouchableOpacity
            key={index}
            style={styles.routeCard}
            onPress={() => openRide(String((index % 3) + 1))}
          >
            <Ionicons
              name="navigate-outline"
              size={17}
              color={BLUE}
            />

            <Text style={styles.routeText}>{route}</Text>

            <Ionicons
              name="arrow-forward"
              size={16}
              color={BLUE}
            />
          </TouchableOpacity>
        ))}

      <TouchableOpacity
        style={styles.offerButton}
        onPress={() => router.push('/(tabs)/offer')}
      >
        <Ionicons name="add-circle-outline" size={20} color="#FFFFFF" />
        <Text style={styles.offerButtonText}>Offer a Ride</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
    paddingHorizontal: 17,
    paddingTop: 18,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  greeting: {
    color: '#777',
    fontSize: 12,
  },

  username: {
    color: '#17233D',
    fontSize: 19,
    fontWeight: 'bold',
  },

  headerIcons: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },

  searchBox: {
    height: 46,
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E7EE',
    marginBottom: 18,
  },

  searchInput: {
    flex: 1,
    fontSize: 11,
    marginLeft: 9,
    color: '#333',
  },

  banner: {
    backgroundColor: '#E3F4FF',
    padding: 17,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
    minHeight: 130,
  },

  bannerTitle: {
    color: '#183D7C',
    fontWeight: 'bold',
    fontSize: 16,
  },

  bannerCaption: {
    fontSize: 9,
    color: '#667B96',
    marginTop: 8,
  },

  routeCard: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  routeText: {
    flex: 1,
    marginLeft: 10,
    color: '#28446F',
    fontSize: 12,
    fontWeight: '600',
  },

  offerButton: {
    backgroundColor: BLUE,
    borderRadius: 11,
    height: 47,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 15,
  },

  offerButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
