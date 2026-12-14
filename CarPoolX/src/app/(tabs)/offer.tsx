
import { useState } from 'react';

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { BLUE } from '../../components/RideUI';

export default function OfferRideScreen() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [seats, setSeats] = useState('');
  const [price, setPrice] = useState('');

  const publishRide = () => {
    if (!from || !to || !date || !time || !seats || !price) {
      Alert.alert('Missing Information', 'Please fill all fields.');
      return;
    }

    if (from.trim().toLowerCase() === to.trim().toLowerCase()) {
      Alert.alert('Invalid Route', 'Starting point and destination must be different.');
      return;
    }

    if (Number(seats) < 1 || Number(price) < 1) {
      Alert.alert('Invalid Details', 'Seats and price must be greater than zero.');
      return;
    }

    Alert.alert(
      'Ride Published',
      `Your ride from ${from} to ${to} has been published.`
    );

    setFrom('');
    setTo('');
    setDate('');
    setTime('');
    setSeats('');
    setPrice('');
  };

  const renderInput = (
    placeholder: string,
    value: string,
    setter: (value: string) => void,
    icon: keyof typeof Ionicons.glyphMap,
    numeric = false
  ) => (
    <View style={styles.inputContainer}>
      <Ionicons name={icon} size={19} color={BLUE} />

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#8993A3"
        value={value}
        onChangeText={setter}
        keyboardType={numeric ? 'numeric' : 'default'}
      />
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <Text style={styles.title}>Offer a Ride</Text>

      <Text style={styles.subtitle}>
        Share your journey with other travellers.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Starting Location</Text>

        {renderInput(
          'Enter starting location',
          from,
          setFrom,
          'location-outline'
        )}

        <Text style={styles.label}>Destination</Text>

        {renderInput(
          'Enter destination',
          to,
          setTo,
          'navigate-outline'
        )}

        <Text style={styles.label}>Travel Date</Text>

        {renderInput(
          'DD/MM/YYYY',
          date,
          setDate,
          'calendar-outline'
        )}

        <Text style={styles.label}>Departure Time</Text>

        {renderInput(
          'Example: 08:30 AM',
          time,
          setTime,
          'time-outline'
        )}

        <Text style={styles.label}>Available Seats</Text>

        {renderInput(
          'Enter number of seats',
          seats,
          setSeats,
          'people-outline',
          true
        )}

        <Text style={styles.label}>Price per Seat (₹)</Text>

        {renderInput(
          'Enter amount',
          price,
          setPrice,
          'cash-outline',
          true
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={publishRide}
        >
          <Text style={styles.buttonText}>Publish Ride</Text>
          <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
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
  },

  subtitle: {
    color: '#7B8798',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 25,
  },

  form: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 14,
  },

  label: {
    color: '#26344D',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  inputContainer: {
    height: 48,
    borderWidth: 1,
    borderColor: '#E0E5ED',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 17,
    gap: 10,
  },

  input: {
    flex: 1,
    fontSize: 12,
    color: '#26344D',
  },

  button: {
    backgroundColor: BLUE,
    height: 49,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
