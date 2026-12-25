import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Ralat', 'Sila masukkan e-mel dan kata laluan');
      return;
    }

    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);

    if (success) {
      router.replace('/home');
    } else {
      Alert.alert('Ralat', 'E-mel atau kata laluan tidak sah');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <View style={styles.headerContent}>
          <Image
            source={require('../assets/images/polimas.png.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>Sistem Helpdesk</Text>
          <Text style={styles.headerSubtitle}>POLIMAS</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.demoCard}>
          <Ionicons name="warning-outline" size={24} color={PRIMARY} />
          <Text style={styles.demoText}>
            Demo sahaja. Jangan masukkan maklumat sebenar.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Log Masuk</Text>
          <Text style={styles.cardSubtitle}>
            Sila log masuk untuk mengakses sistem helpdesk
          </Text>

          <Text style={styles.inputLabel}>E-mel *</Text>
          <TextInput
            mode="outlined"
            value={email}
            onChangeText={setEmail}
            placeholder="nama@polimas.edu.my"
            placeholderTextColor={MUTED}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="email-outline" color={MUTED} />}
          />

          <Text style={styles.inputLabel}>Kata Laluan *</Text>
          <TextInput
            mode="outlined"
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan kata laluan"
            placeholderTextColor={MUTED}
            secureTextEntry={!showPassword}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="lock-outline" color={MUTED} />}
            right={
              <TextInput.Icon 
                icon={showPassword ? "eye-off" : "eye"} 
                onPress={() => setShowPassword(!showPassword)}
                color={MUTED}
              />
            }
          />

          <TouchableOpacity
            style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Memuatkan...' : 'Log Masuk'}
            </Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ATAU</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => router.push('/register')}
          >
            <Text style={styles.registerButtonText}>Daftar Akaun Baru</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="information-circle" size={24} color={PRIMARY} />
          <Text style={styles.infoText}>
            Daftar akaun untuk mengakses sistem helpdesk dan menjejak status aduan anda.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingVertical: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 16,
  },
  headerSubtitle: {
    color: '#fff',
    fontSize: 16,
    marginTop: 4,
    opacity: 0.9,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: MUTED,
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#fff',
  },
  loginButton: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  loginButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    color: MUTED,
    fontSize: 12,
  },
  registerButton: {
    borderWidth: 2,
    borderColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  registerButtonText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#92400E',
    marginLeft: 12,
    lineHeight: 20,
  },
  demoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFBEB',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  demoText: {
    flex: 1,
    fontSize: 13,
    color: '#92400E',
    marginLeft: 12,
    lineHeight: 20,
  },
});