import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';

const PRIMARY = '#D36B34';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

export default function SplashScreen() {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    }
  }, [user, isLoading]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[PRIMARY, '#F3B07A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      >
        <View style={styles.content}>
          <View style={styles.card}>
            <View style={styles.logoCircle}>
              <Image
                source={require('../assets/images/polimas.png.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.welcomeText}>Selamat Datang ke</Text>
            <Text style={styles.titleText}>Helpdesk POLIMAS</Text>

            <ActivityIndicator
              size="large"
              color={PRIMARY}
              style={{ marginTop: 16 }}
            />

            <Text style={styles.subtitleText}>
              Menyemak status log masuk...
            </Text>
          </View>

          <Text style={styles.footerText}>
            Hakcipta © 2026 Politeknik Sultan Abdul Halim Muadzam Shah (POLIMAS)
          </Text>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  gradientBackground: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 8,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '800',
    color: PRIMARY,
  },
  logo: {
    width: 56,
    height: 56,
  },  
  welcomeText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
  },
  titleText: {
    fontSize: 26,
    fontWeight: '800',
    color: TEXT_COLOR,
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitleText: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  primaryButton: {
    marginTop: 4,
    width: '100%',
    borderRadius: 24,
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 8,
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  footerText: {
    marginTop: 24,
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
});
