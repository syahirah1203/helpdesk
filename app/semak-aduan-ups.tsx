import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#2563EB';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

export default function SemakAduanUPSScreen() {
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
      // Replace with actual API endpoint for UPS
      const response = await axios.get(
        `https://helpdesk.polimas.edu.my/api/ups/complaints/${nomborAduan}`,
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
            console.log('UPS Complaint data:', response.data);
          },
        },
        { text: 'Tutup' },
      ]);
    } catch (error: any) {
      if (error.response?.status === 404) {
        Alert.alert('Tidak Dijumpai', 'Tiada aduan ditemui dengan maklumat yang diberikan');
      } else {
        console.error('Error checking UPS complaint:', error);
        Alert.alert('Ralat', 'Gagal menyemak aduan. Sila cuba lagi.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Ionicons name="chevron-back" size={24} color={TEXT_COLOR} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.headerTitle}>Semak Status Aduan UPS</Text>
          <Text style={styles.headerSubtitle}>
            Masukkan e-mel dan nombor aduan untuk melihat kemaskini.
          </Text>
        </View>
        <View style={styles.headerRightSpacer} />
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

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={24} color={PRIMARY} />
            <Text style={styles.infoTitle}>Maklumat Berguna</Text>
          </View>
          <Text style={styles.infoText}>
            • Nombor aduan dihantar ke e-mel anda selepas aduan dibuat
          </Text>
          <Text style={styles.infoText}>
            • Status aduan akan dikemaskini secara berkala
          </Text>
          <Text style={styles.infoText}>
            • Hubungi Unit Pengurusan Sumber untuk sebarang pertanyaan
          </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    marginRight: 12,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_COLOR,
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#6B7280',
  },
  headerRightSpacer: {
    width: 36,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  formCard: {
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 4,
  },
  fieldContainer: {
    marginBottom: 24,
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
  infoCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#93C5FD',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
    marginBottom: 8,
  },
});