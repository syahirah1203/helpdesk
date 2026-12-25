import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { api } from '@/config/api';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#2563EB';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

const UNITS = [
  'Asrama','CISEC','JHEP','JKA','JKE','JKM','JMSK','JP','JPA',
  'JTMK','Kaunseling','Kewangan','Kualiti','Pemandu','Pentadbiran',
  'Peperiksaan','Perpustakaan','PRO','Stor','UIDM','ULPL','UPLI',
  'UPS','USKK','USTM',
];

const JENIS_ELEKTRIK = [
  'Isolator','Kipas','Lain-lain Elektrik','Lampu Kecemasan',
  'Lampu Mentol','Lampu Panjang','Lampu Pendek','Lampu Sign Keluar',
  'Lampu Spotlight','Papan Agihan','Soket','Suis','Trip',
];

export default function UPSElektrikalForm() {
  //Get user info from route params
  const params = useLocalSearchParams();

  const userInfo = {
    nama: params.nama as string,
    emel: params.emel as string,
    noTelefon: params.noTelefon as string,
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    unit: '',
    lokasiKerosakan: '',
    kategoriPengguna: '',
    jenisElektrik: '',
    keteranganAduan: '',
  });

  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showKategoriDropdown, setShowKategoriDropdown] = useState(false);
  const [showJenisDropdown, setShowJenisDropdown] = useState(false);

  const KATEGORI_PENGGUNA = ['Kakitangan', 'Pelajar'];

  const handleSubmit = async () => {
    if (!formData.unit || !formData.lokasiKerosakan || !formData.kategoriPengguna || !formData.jenisElektrik || !formData.keteranganAduan) {
    Alert.alert('Ralat', 'Sila lengkapkan semua ruangan yang bertanda *');
    return;
  }

  // Generate 5-digit ticket
  const ticketNumber = Math.floor(10000 + Math.random() * 90000).toString();
  
  // Prepare data
  const completeData = {
    ticketNumber,
    email: userInfo.emel,
    name: userInfo.nama,
    phone: userInfo.noTelefon,
    category: 'Kerosakan Elektrikal',
    subcategory: formData.jenisElektrik,
    kategoriPengguna: formData.kategoriPengguna,
    unit: formData.unit,
    location: formData.lokasiKerosakan || '',
    description: formData.keteranganAduan,
    status: 'Diterima',
    dateSubmitted: new Date().toISOString(),
    lastUpdate: new Date().toISOString(),
  };
  
  setIsSubmitting(true);
  try {
    // Submit to MockAPI
    await api.submitUPSComplaint(completeData);
    setIsSubmitting(false);
    
    // Show success
    Alert.alert(
      'Berjaya! 🎉',
      `Aduan kerosakan elektrikal anda telah dihantar.\n\n📋 Nombor Tiket: ${ticketNumber}\n\nSila simpan nombor tiket ini untuk menyemak status aduan anda.`,
      [
        {
          text: 'Semak Aduan',
          onPress: () => {
            // Clear form first
            setFormData({
              unit: '',
              lokasiKerosakan: '',
              kategoriPengguna: '',
              jenisElektrik: '', // Change based on form
              keteranganAduan: '',
            });
            
          // Navigate to semak aduan
          router.push({
            pathname: '/semak-aduan-ups',
            params: { 
              ticketNumber: ticketNumber,
              email: userInfo.emel,
              fromSubmission: 'true',
            }
          });
        },
      },
      {
          text: 'OK',
          onPress: () => {
            // Clear form
            setFormData({
              unit: '',
              lokasiKerosakan: '',
              kategoriPengguna: '',
              jenisElektrik: '',
              keteranganAduan: '',
            });
            
            // Go home
            router.replace('/home');
          },
        },
      ]
    );
  } catch (error) {
    setIsSubmitting(false);
    console.error('Submit error:', error);
    Alert.alert('Ralat', 'Gagal menghantar aduan. Sila cuba lagi.');
  }
};

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <LinearGradient colors={[PRIMARY, '#3B82F6']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kerosakan Elektrikal</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.card}>
          <Text style={styles.subtitle}>
            Sila pastikan semua ruangan bertanda * diisi
          </Text>

          {/* Unit */}
          <Text style={styles.inputLabel}>Jabatan / Unit *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowUnitDropdown(!showUnitDropdown)}
          >
            <Text style={formData.unit ? styles.dropdownText : styles.dropdownPlaceholder}>
              {formData.unit || '— Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showUnitDropdown && (
            <ScrollView style={styles.dropdownMenu}>
              {UNITS.map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, unit });
                    setShowUnitDropdown(false);
                  }}
                >
                  <Text>{unit}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Lokasi */}
          <Text style={styles.inputLabel}>Lokasi Kerosakan *</Text>
          <TextInput
            mode="outlined"
            value={formData.lokasiKerosakan}
            onChangeText={(text) =>
              setFormData({ ...formData, lokasiKerosakan: text })
            }
          />

          {/* Kategori */}
          <Text style={styles.inputLabel}>Kategori Pengguna *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowKategoriDropdown(!showKategoriDropdown)}
          >
            <Text
              style={
                formData.kategoriPengguna
                  ? styles.dropdownText
                  : styles.dropdownPlaceholder
              }
            >
              {formData.kategoriPengguna || '— Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showKategoriDropdown && (
            <View style={styles.dropdownMenu}>
              {KATEGORI_PENGGUNA.map((kategori) => (
                <TouchableOpacity
                  key={kategori}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, kategoriPengguna: kategori });
                    setShowKategoriDropdown(false);
                  }}
                >
                  <Text>{kategori}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Jenis */}
          <Text style={styles.inputLabel}>Jenis Kerosakan *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowJenisDropdown(!showJenisDropdown)}
          >
            <Text
              style={
                formData.jenisElektrik
                  ? styles.dropdownText
                  : styles.dropdownPlaceholder
              }
            >
              {formData.jenisElektrik || '— Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showJenisDropdown && (
            <ScrollView style={styles.dropdownMenu}>
              {JENIS_ELEKTRIK.map((jenis) => (
                <TouchableOpacity
                  key={jenis}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, jenisElektrik: jenis });
                    setShowJenisDropdown(false);
                  }}
                >
                  <Text>{jenis}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {/* Keterangan */}
          <Text style={styles.inputLabel}>Keterangan Aduan *</Text>
          <TextInput
            mode="outlined"
            multiline
            numberOfLines={5}
            value={formData.keteranganAduan}
            onChangeText={(text) =>
              setFormData({ ...formData, keteranganAduan: text })
            }
          />

          {/* Submit */}
          <TouchableOpacity
            style={[styles.primaryButton, isSubmitting && styles.primaryButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? 'Menghantar...' : 'Hantar Aduan'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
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
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    margin: 24,
  },
  subtitle: { color: MUTED, marginBottom: 16 },
  inputLabel: { fontWeight: '600', marginTop: 16, marginBottom: 8 },
  dropdown: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropdownText: { color: TEXT_COLOR },
  dropdownPlaceholder: { color: MUTED },
  dropdownMenu: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    marginTop: 8,
    maxHeight: 200,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  primaryButton: {
    backgroundColor: PRIMARY,
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 24,
  },
  primaryButtonDisabled: { backgroundColor: '#9CA3AF' },
  primaryButtonText: { color: '#fff', fontWeight: '600' },
});
