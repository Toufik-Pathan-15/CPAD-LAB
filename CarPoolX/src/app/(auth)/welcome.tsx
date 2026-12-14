
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
    CarPoolLogo,
    COLORS,
    PrimaryButton,
} from '../../components/AuthUI';

export default function WelcomeScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <CarPoolLogo />

      <Text style={styles.tagline}>
        Your Route. Your People. Your Ride.
      </Text>

      <Text style={styles.description}>
        Share your journey, Save your cost.
        {'\n'}
        Meet people going your way.
      </Text>

      <View style={styles.illustration}>
        <View style={styles.city}>
          <Ionicons
            name="business"
            size={55}
            color="#B9DFFF"
          />
          <Ionicons
            name="business"
            size={75}
            color="#A6D8F7"
          />
          <Ionicons
            name="business"
            size={45}
            color="#C8E8FA"
          />
        </View>

        <View style={styles.car}>
          <Ionicons
            name="car-sport"
            size={120}
            color={COLORS.blue}
          />
        </View>

        <View style={styles.road}>
          <View style={styles.roadLine} />
        </View>
      </View>

      <PrimaryButton
        title="Get Started"
        icon="arrow-forward"
        onPress={() => router.push('/(auth)/login')}
      />

      <View style={styles.features}>
        <View style={styles.feature}>
          <Ionicons
            name="navigate-circle-outline"
            size={20}
            color="#555"
          />
          <Text style={styles.featureText}>
            Smart Routes
          </Text>
        </View>

        <View style={styles.feature}>
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color="#555"
          />
          <Text style={styles.featureText}>
            Verified Users
          </Text>
        </View>

        <View style={styles.feature}>
          <Ionicons
            name="people-outline"
            size={20}
            color="#555"
          />
          <Text style={styles.featureText}>
            Cost Sharing
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 30,
  },

  tagline: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 14,
    marginTop: 5,
  },

  description: {
    color: '#777',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 18,
  },

  illustration: {
    height: 205,
    width: '100%',
    marginTop: 25,
    marginBottom: 20,
    backgroundColor: '#E5F4FF',
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  city: {
    position: 'absolute',
    top: 15,
    width: '90%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },

  car: {
    zIndex: 2,
    marginTop: 35,
  },

  road: {
    position: 'absolute',
    bottom: 0,
    height: 28,
    width: '100%',
    backgroundColor: '#B5D8F2',
    justifyContent: 'center',
  },

  roadLine: {
    borderTopWidth: 2,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
  },

  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 25,
  },

  feature: {
    alignItems: 'center',
    gap: 5,
  },

  featureText: {
    fontSize: 9,
    color: '#596273',
  },
});
