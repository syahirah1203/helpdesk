import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY = '#D36B34';
const MUTED = '#6B7280';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

export default function SemakAduanScreen() {
  const [email, setEmail] = useState('');
  const [nomborAduan, setNomborAduan] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCheck = async () => {
    if (!email || !nomborAduan) {
      Alert.alert('Ralat', 'Sila isi semua medan yang diperlukan');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Ralat', 'Sila masukkan alamat e-mel yang sah');
      return;
    }

    setLoading(true);
    try {
      // Replace with actual API endpoint
      const response = await axios.get(
        `https://helpdesk.polimas.edu.my/api/complaints/${nomborAduan}`,
        {
          params: { email },
        }
      );

      // Navigate to complaint details screen or show in modal
      Alert.alert('Berjaya', 'Maklumat aduan ditemui', [
        {
          text: 'Lihat',
          onPress: () => {
            // Navigate to complaint details
            console.log('Complaint data:', response.data);
          },
        },
        { text: 'Tutup' },
      ]);
    } catch (error: any) {
      if (error.response?.status === 404) {
        Alert.alert('Tidak Dijumpai', 'Tiada aduan ditemui dengan maklumat yang diberikan');
      } else {
        console.error('Error checking complaint:', error);
        Alert.alert('Ralat', 'Gagal menyemak aduan. Sila cuba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Smooth Header */}
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Semak Status Aduan</Text>

        <View style={{ width: 40 }} />
      </LinearGradient>

      {/* Subtitle (outside header) */}
      <View style={styles.subtitleContainer}>
        <Text style={styles.pageSubtitle}>
          Masukkan e-mel dan nombor tiket untuk melihat kemaskini terkini.
        </Text>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.formCard}>
          {/* Email Field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>E-mel</Text>
            <TextInput
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan alamat e-mel"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />
          </View>

          {/* Complaint Number Field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Nombor Aduan</Text>
            <TextInput
              mode="outlined"
              value={nomborAduan}
              onChangeText={setNomborAduan}
              placeholder="Masukkan nombor aduan"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />
          </View>

          {/* Action Button */}
          <TouchableOpacity
            style={styles.checkButton}
            onPress={handleCheck}
            disabled={loading}
            activeOpacity={0.9}
          >
            <Text style={styles.checkButtonText}>
              {loading ? 'Menyemak...' : 'Papar Aduan'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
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
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#FDECDC',
  },
  subtitleContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  pageSubtitle: {
    fontSize: 14,
    color: MUTED,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginHorizontal: 0,
    marginTop: 10,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
  },
  checkButton: {
    backgroundColor: PRIMARY,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
  },
  checkButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

