import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {api} from '@/config/api';

const PRIMARY = '#2563EB';
const MUTED = '#6B7280';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

export default function SemakAduanScreen() {
  const params = useLocalSearchParams();
  const [email, setEmail] = useState('');
  const [nomborTiket, setNomborTiket] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-fill if coming from submission
  useEffect(() => {
    if (params.ticketNumber) {
      setNomborTiket(params.ticketNumber as string);
    }
  }, [params]);

  const handleCheck = async () => {
  if (!email || !nomborTiket) {
    Alert.alert('Ralat', 'Sila isi semua medan yang diperlukan');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Alert.alert('Ralat', 'Sila masukkan alamat e-mel yang sah');
    return;
  }

  // Validate ticket number (5 digits)
  if (!/^\d{5}$/.test(nomborTiket)) {
    Alert.alert('Ralat', 'Nombor tiket mestilah 5 digit');
    return;
  }

  setLoading(true);

try {
    // Get from MockAPI
    console.log('Checking ticket:', nomborTiket, 'for email:', email);
    const complaint = await api.getComplaint(nomborTiket, email);
    
    setLoading(false);
    
    if (!complaint) {
      Alert.alert('Tidak Dijumpai', 'Tiada aduan ditemui dengan maklumat yang diberikan');
      return;
    }

    // Format dates
    const submittedDate = new Date(complaint.dateSubmitted);
    const updatedDate = new Date(complaint.lastUpdate);
    
    // Show complaint details
    Alert.alert(
      'Maklumat Aduan ✅',
      `Nombor Tiket: ${complaint.ticketNumber}\n\n` +
      `Kategori: ${complaint.category}\n` +
      `Sub-kategori: ${complaint.subcategory || '-'}\n` +
      `Status: ${complaint.status}\n\n` +
      `Keterangan: ${complaint.description}\n\n` +
      `Lokasi: ${complaint.location || '-'}\n` +
      `Unit: ${complaint.unit}\n\n` +
      `Tarikh Hantar: ${submittedDate.toLocaleDateString('ms-MY')} ${submittedDate.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' })}\n` +
      `Kemaskini Terakhir: ${updatedDate.toLocaleDateString('ms-MY')} ${updatedDate.toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit' })}`,
      [{ text: 'OK' }]
    );
  } catch (error) {
    setLoading(false);
    console.error('Check error:', error);
    Alert.alert('Ralat', 'Gagal menyemak aduan. Sila cuba lagi.');
  }
};

  /*const handleCheck = async () => {
    if (!email || !nomborTiket) {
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
    
    // Simulate API call (replace with actual API)
    setTimeout(() => {
      setLoading(false);
      
      // Mock complaint data
      const mockComplaint = {
        ticketNumber: nomborTiket,
        category: 'Kerosakan Elektrikal',
        status: 'Dalam Proses',
        description: 'Kerosakan lampu di Makmal 3',
        dateSubmitted: '02 Jan 2026',
        lastUpdate: '03 Jan 2026',
        estimatedCompletion: '05 Jan 2026',
      };

      // Show complaint details
      Alert.alert(
        'Maklumat Aduan',
        `Nombor Tiket: ${mockComplaint.ticketNumber}\n\n` +
        `Kategori: ${mockComplaint.category}\n` +
        `Status: ${mockComplaint.status}\n\n` +
        `Keterangan: ${mockComplaint.description}\n\n` +
        `Tarikh Hantar: ${mockComplaint.dateSubmitted}\n` +
        `Kemaskini Terakhir: ${mockComplaint.lastUpdate}\n` +
        `Anggaran Siap: ${mockComplaint.estimatedCompletion}`,
        [{ text: 'OK' }]
      );
    }, 1000);

    // Replace above with actual API call:
    try {
      const response = await api.getComplaint(nomborTiket, email);
        `https://helpdesk.polimas.edu.my/api/complaints/${nomborTiket}`,
        { params: { email } }
      );
      
      // Navigate to complaint details screen
      router.push({
        pathname: '/complaint-details',
        params: { complaint: JSON.stringify(response.data) }
      });
    } catch (error: any) {
      if (error.response?.status === 404) {
        Alert.alert('Tidak Dijumpai', 'Tiada aduan ditemui dengan maklumat yang diberikan');
      } else {
        Alert.alert('Ralat', 'Gagal menyemak aduan. Sila cuba lagi.');
      }
    } finally {
      setLoading(false);
    }
    
  };*/

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Header */}
      <LinearGradient colors={[PRIMARY, '#3B82F6']} style={styles.header}>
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
            <Text style={styles.label}>E-mel *</Text>
            <TextInput
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              placeholder="nama@polimas.edu.my"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />
          </View>

          {/* Ticket Number Field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Nombor Tiket *</Text>
            <TextInput
              mode="outlined"
              value={nomborTiket}
              onChangeText={setNomborTiket}
              placeholder="Contoh: ADU12345678"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />
            <Text style={styles.helperText}>
              Nombor tiket dihantar ke e-mel anda selepas aduan dibuat
            </Text>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            style={styles.checkButton}
            onPress={handleCheck}
            disabled={loading}
            activeOpacity={0.9}
          >
            <Ionicons name="search-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.checkButtonText}>
              {loading ? 'Menyemak...' : 'Semak Aduan'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={24} color={PRIMARY} />
            <Text style={styles.infoTitle}>Maklumat Berguna</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="checkmark-circle-outline" size={16} color="#22C55E" />
            <Text style={styles.infoText}>
              Nombor tiket dihantar ke e-mel anda selepas aduan dibuat
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color="#F59E0B" />
            <Text style={styles.infoText}>
              Status aduan akan dikemaskini secara berkala
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="mail-outline" size={16} color="#3B82F6" />
            <Text style={styles.infoText}>
              Anda akan menerima notifikasi e-mel untuk setiap kemaskini
            </Text>
          </View>
        </View>

        {/* Status Guide */}
        <View style={styles.statusGuide}>
          <Text style={styles.statusGuideTitle}>Status Aduan</Text>
          
          <View style={styles.statusItem}>
            <View style={[styles.statusDot, { backgroundColor: '#22C55E' }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusName}>Diterima</Text>
              <Text style={styles.statusDesc}>Aduan telah diterima dan didaftarkan</Text>
            </View>
          </View>

          <View style={styles.statusItem}>
            <View style={[styles.statusDot, { backgroundColor: '#F59E0B' }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusName}>Dalam Proses</Text>
              <Text style={styles.statusDesc}>Sedang diproses oleh pasukan teknikal</Text>
            </View>
          </View>

          <View style={styles.statusItem}>
            <View style={[styles.statusDot, { backgroundColor: '#3B82F6' }]} />
            <View style={styles.statusContent}>
              <Text style={styles.statusName}>Selesai</Text>
              <Text style={styles.statusDesc}>Aduan telah diselesaikan</Text>
            </View>
          </View>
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
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
    fontStyle: 'italic',
  },
  checkButton: {
    flexDirection: 'row',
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
    backgroundColor: '#FFFBEB',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
  statusGuide: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
  },
  statusGuideTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 16,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    marginRight: 12,
  },
  statusContent: {
    flex: 1,
  },
  statusName: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 2,
  },
  statusDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});