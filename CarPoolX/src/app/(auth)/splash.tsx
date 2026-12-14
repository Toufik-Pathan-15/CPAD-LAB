
import { router } from 'expo-router';
import { useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    CarPoolLogo,
    COLORS,
} from '../../components/AuthUI';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/welcome');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <CarPoolLogo />

        <Text style={styles.tagline}>
          Your Route. Your People.
        </Text>

        <Text style={styles.tagline}>
          Your Ride.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  center: {
    alignItems: 'center',
  },

  tagline: {
    color: '#424750',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 3,
  },
});
