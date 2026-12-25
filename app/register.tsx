import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Ralat', 'Kata laluan tidak sepadan');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Ralat', 'Kata laluan mestilah sekurang-kurangnya 6 aksara');
      return;
    }

    setIsLoading(true);
    const success = await register(name, email, phone, password);
    setIsLoading(false);

    if (success) {
      Alert.alert(
        'Berjaya!',
        'Akaun anda telah didaftarkan. Anda kini boleh menggunakan sistem helpdesk.',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/home'),
          },
        ]
      );
    } else {
      Alert.alert('Ralat', 'E-mel sudah didaftarkan. Sila gunakan e-mel lain.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daftar Akaun</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.demoCard}>
          <Ionicons name="warning-outline" size={24} color={PRIMARY} />
          <Text style={styles.demoText}>
            Demo sahaja. Jangan masukkan maklumat sebenar.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="person-add" size={48} color={PRIMARY} />
          </View>

          <Text style={styles.cardTitle}>Cipta Akaun Baru</Text>
          <Text style={styles.cardSubtitle}>
            Lengkapkan maklumat di bawah untuk mendaftar
          </Text>

          <Text style={styles.inputLabel}>Nama Penuh *</Text>
          <TextInput
            mode="outlined"
            value={name}
            onChangeText={setName}
            placeholder="Ahmad Bin Ali"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="account" color={MUTED} />}
          />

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
            left={<TextInput.Icon icon="email" color={MUTED} />}
          />

          <Text style={styles.inputLabel}>No. Telefon *</Text>
          <TextInput
            mode="outlined"
            value={phone}
            onChangeText={setPhone}
            placeholder="0123456789"
            placeholderTextColor={MUTED}
            keyboardType="phone-pad"
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="phone" color={MUTED} />}
          />

          <Text style={styles.inputLabel}>Kata Laluan *</Text>
          <TextInput
            mode="outlined"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimum 6 aksara"
            placeholderTextColor={MUTED}
            secureTextEntry={!showPassword}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="lock" color={MUTED} />}
            right={
              <TextInput.Icon 
                icon={showPassword ? "eye-off" : "eye"} 
                onPress={() => setShowPassword(!showPassword)}
                color={MUTED}
              />
            }
          />

          <Text style={styles.inputLabel}>Sahkan Kata Laluan *</Text>
          <TextInput
            mode="outlined"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Masukkan semula kata laluan"
            placeholderTextColor={MUTED}
            secureTextEntry={!showConfirmPassword}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
            left={<TextInput.Icon icon="lock-check" color={MUTED} />}
            right={
              <TextInput.Icon 
                icon={showConfirmPassword ? "eye-off" : "eye"} 
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                color={MUTED}
              />
            }
          />

          <TouchableOpacity
            style={[styles.registerButton, isLoading && styles.registerButtonDisabled]}
            onPress={handleRegister}
            disabled={isLoading}
          >
            <Text style={styles.registerButtonText}>
              {isLoading ? 'Mendaftar...' : 'Daftar Sekarang'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginLink}
            onPress={() => router.back()}
          >
            <Text style={styles.loginLinkText}>
              Sudah mempunyai akaun? <Text style={styles.loginLinkBold}>Log Masuk</Text>
            </Text>
          </TouchableOpacity>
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
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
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
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT_COLOR,
    textAlign: 'center',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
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
  registerButton: {
    backgroundColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  registerButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loginLink: {
    alignItems: 'center',
    marginTop: 16,
  },
  loginLinkText: {
    fontSize: 14,
    color: MUTED,
  },
  loginLinkBold: {
    color: PRIMARY,
    fontWeight: '600',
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