

import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { BLUE } from '../../components/RideUI';

const conversations = [
  {
    id: 1,
    name: 'Rahul S.',
    message: 'Hello! Are you joining the trip?',
    time: '8:30 AM',
  },
  {
    id: 2,
    name: 'Neha K.',
    message: 'I will reach the pickup point.',
    time: 'Yesterday',
  },
  {
    id: 3,
    name: 'Amit P.',
    message: 'Thank you for sharing the ride.',
    time: 'Monday',
  },
];

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages</Text>

      <ScrollView>
        {conversations.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.chatCard}
            onPress={() =>
              Alert.alert(
                `Chat with ${item.name}`,
                'Messaging functionality will be connected later.'
              )
            }
          >
            <Ionicons
              name="person-circle"
              size={49}
              color={BLUE}
            />

            <View style={styles.chatContent}>
              <Text style={styles.name}>{item.name}</Text>

              <Text
                style={styles.message}
                numberOfLines={1}
              >
                {item.message}
              </Text>
            </View>

            <Text style={styles.time}>{item.time}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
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

  chatCard: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 1,
  },

  chatContent: {
    flex: 1,
    marginLeft: 10,
  },

  name: {
    color: '#26344D',
    fontSize: 13,
    fontWeight: 'bold',
  },

  message: {
    color: '#87909F',
    fontSize: 11,
    marginTop: 5,
  },

  time: {
    color: '#8993A3',
    fontSize: 9,
  },
});
