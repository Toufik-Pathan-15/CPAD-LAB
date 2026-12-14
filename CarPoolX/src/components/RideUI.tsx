

import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export const BLUE = '#1555ED';
export const GREEN = '#00C99A';

export interface Ride {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  driver: string;
  car: string;
  seats: number;
  price: number;
  status: 'Upcoming' | 'Past';
}

export const rides: Ride[] = [
  {
    id: '1',
    from: 'Andheri',
    to: 'Powai',
    date: '20 Dec 2026',
    time: '8:30 AM',
    driver: 'Rahul S.',
    car: 'Honda City - MH 02 AB 1234',
    seats: 2,
    price: 75,
    status: 'Upcoming',
  },
  {
    id: '2',
    from: 'BKC',
    to: 'Andheri',
    date: '21 Dec 2026',
    time: '9:00 AM',
    driver: 'Neha K.',
    car: 'Hyundai i20',
    seats: 1,
    price: 60,
    status: 'Upcoming',
  },
  {
    id: '3',
    from: 'Thane',
    to: 'Powai',
    date: '22 Dec 2026',
    time: '8:00 AM',
    driver: 'Amit P.',
    car: 'Maruti Swift',
    seats: 3,
    price: 90,
    status: 'Upcoming',
  },
  {
    id: '4',
    from: 'Vasai',
    to: 'Andheri',
    date: '01 Dec 2026',
    time: '7:30 AM',
    driver: 'Karan M.',
    car: 'Tata Nexon',
    seats: 2,
    price: 100,
    status: 'Past',
  },
];

export function SectionTitle({
  title,
  action,
  onPress,
}: {
  title: string;
  action?: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {action && (
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.action}>{action}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function RideCard({
  ride,
  onPress,
}: {
  ride: Ride;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.rowBetween}>
        <View style={styles.row}>
          <Ionicons
            name="location-outline"
            size={18}
            color={BLUE}
          />

          <Text style={styles.route}>
            {ride.from} → {ride.to}
          </Text>
        </View>

        <Text style={styles.price}>₹{ride.price}</Text>
      </View>

      <Text style={styles.date}>
        {ride.time} • {ride.date}
      </Text>

      <View style={styles.divider} />

      <View style={styles.rowBetween}>
        <View style={styles.row}>
          <Ionicons
            name="person-circle"
            size={37}
            color={BLUE}
          />

          <View>
            <Text style={styles.driver}>{ride.driver}</Text>
            <Text style={styles.car}>{ride.car}</Text>
          </View>
        </View>

        <View style={styles.seatBadge}>
          <Text style={styles.seatText}>
            {ride.seats} Seats
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.viewDetails}>
          View Details
        </Text>

        <Ionicons
          name="arrow-forward"
          size={16}
          color={BLUE}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 13,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  route: {
    color: '#253550',
    fontWeight: 'bold',
    fontSize: 13,
  },

  price: {
    color: BLUE,
    fontSize: 15,
    fontWeight: 'bold',
  },

  date: {
    fontSize: 10,
    color: '#87909F',
    marginTop: 6,
  },

  divider: {
    height: 1,
    backgroundColor: '#E8EDF3',
    marginVertical: 12,
  },

  driver: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#26344D',
  },

  car: {
    fontSize: 9,
    color: '#8993A3',
    marginTop: 3,
  },

  seatBadge: {
    backgroundColor: '#E9F5EF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 7,
  },

  seatText: {
    color: '#15965E',
    fontSize: 10,
    fontWeight: 'bold',
  },

  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 12,
    gap: 5,
  },

  viewDetails: {
    color: BLUE,
    fontSize: 11,
    fontWeight: 'bold',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 12,
  },

  sectionTitle: {
    color: '#17233D',
    fontSize: 15,
    fontWeight: 'bold',
  },

  action: {
    color: BLUE,
    fontSize: 11,
    fontWeight: 'bold',
  },
});
