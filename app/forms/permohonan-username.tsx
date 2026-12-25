import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { api } from '@/config/api';
import { maskKadPengenalan } from '@/utils/mask';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

const UNITS = [
  'Asrama', 'CISEC', 'JHEP', 'JKA', 'JKE', 'JKM', 'JMSK', 'JP', 'JPA', 
  'JTMK', 'Kaunseling', 'Kewangan', 'Kualiti', 'Pemandu', 'Pentadbiran', 
  'Peperiksaan', 'Perpustakaan', 'PRO', 'Stor', 'UIDM', 'ULPL', 'UPLI', 
  'UPS', 'USKK', 'USTM'
];

const JAWATAN = [
  'Ketua Unit / Jabatan',
  'Pelajar LI',
  'Pensyarah',
  'Staf Keselamatan',
  'Staf Koperasi',
  'Staf Sokongan Akademik'
];

const WAKTU_BEKERJA = ['Syif', 'WBF'];

export default function PermohonanUsernameForm() {
  const params = useLocalSearchParams();

  const userInfo = {
    nama: params.nama as string,
    emel: params.emel as string,
    noTelefon: params.noTelefon as string,
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nomorKadPengenalan: '',
    jawatan: '',
    namaJawatan: '',
    gredJawatan: '',
    waktuBekerja: '',
    alamatEmelLama: '',
    cadanganUsername: '',
    unit: '',
    lokasiPenempatan: '',
  });

  const handleSubmit = async() => {
    if (!formData.nomorKadPengenalan || !formData.jawatan || !formData.namaJawatan || !formData.gredJawatan || !formData.waktuBekerja || !formData.cadanganUsername || !formData.unit || !formData.lokasiPenempatan) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan yang bertanda *');
      return;
    }

    // Generate ticket number (timestamp-based)
    const ticketNumber = Math.floor(10000 + Math.random() * 90000).toString();
    const descriptionLines = [
      `No Kad Pengenalan: ${maskKadPengenalan(formData.nomorKadPengenalan)}`,
      `Jawatan: ${formData.jawatan}`,
      `Nama Jawatan: ${formData.namaJawatan}`,
      `Gred Jawatan: ${formData.gredJawatan}`,
      `Waktu Bekerja: ${formData.waktuBekerja}`,
      `Emel Lama: ${formData.alamatEmelLama || '-'}`,
      `Cadangan Username: ${formData.cadanganUsername}`,
      `Lokasi Penempatan: ${formData.lokasiPenempatan}`,
    ];

    // Prepare data
    const completeData = {
      ticketNumber,
      email: userInfo.emel,
      name: userInfo.nama,
      phone: userInfo.noTelefon,
      category: 'Permohonan Username Staf Baru',
      subcategory: '-',
      kategoriPengguna: '-',
      unit: formData.unit,
      location: '-',
      description: descriptionLines.join('\n'),
      status: 'Diterima',
      dateSubmitted: new Date().toISOString(),
      lastUpdate: new Date().toISOString(),
    };

    setIsSubmitting(true);
    try {
      // Submit to API
      await api.submitComplaint(completeData);
      setIsSubmitting(false);
      
      // Show success
      Alert.alert(
        'Berjaya! 🎉',
        `Aduan anda telah dihantar.\n\n📋 Nombor Tiket: ${ticketNumber}\n\nSila simpan nombor tiket ini untuk menyemak status aduan anda.`,
        [
          {
                text: 'Semak Aduan',
                onPress: () => {
                  // Clear form first
                  setFormData({
                    nomorKadPengenalan: '',
                    jawatan: '',
                    namaJawatan: '',
                    gredJawatan: '',
                    waktuBekerja: '',
                    alamatEmelLama: '',
                    cadanganUsername: '',
                    unit: '',
                    lokasiPenempatan: '',
                  });
                  
                // Navigate to semak aduan
                router.push({
                  pathname: '/semak-aduan',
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
              onPress: () => router.replace('/home'),
            },
          ]
        );
      } catch (error) {
        setIsSubmitting(false);
        console.error('Submit error:', error);
        Alert.alert('Ralat', 'Gagal menghantar aduan. Sila cuba lagi.');
      }
    };

  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showJawatanDropdown, setShowJawatanDropdown] = useState(false);
  const [showWaktuDropdown, setShowWaktuDropdown] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Permohonan Username</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="person-add-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Permohonan Username Bagi Staf Baru</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Admin Sistem Aplikasi akan menghantar maklumat Username untuk anda log masuk ke dalam sistem-sistem yang disediakan di POLIMAS. Notifikasi akan dihantar untuk maklumat username.
            </Text>
            <Text style={[styles.infoText, { marginTop: 12, fontWeight: '600' }]}>
              Sebarang maklum balas adalah melalui USTM Helpdesk ini di Semak Aduan (masukkan e-mel yang digunakan semasa menghantar permohonan ini & no.tiket yang telah anda terima setelah hantar permohonan ini).
            </Text>
          </View>

          <Text style={styles.inputLabel}>Nombor Kad Pengenalan *</Text>
          <TextInput
            mode="outlined"
            value={formData.nomorKadPengenalan}
            onChangeText={(text) => setFormData({ ...formData, nomorKadPengenalan: text })}
            placeholder="Masukkan nombor kad pengenalan"
            placeholderTextColor={MUTED}
            keyboardType="numeric"
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Jawatan *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowJawatanDropdown(!showJawatanDropdown)}
          >
            <Text style={formData.jawatan ? styles.dropdownText : styles.dropdownPlaceholder}>
              {formData.jawatan || '— Sila Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showJawatanDropdown && (
            <View style={styles.dropdownMenu}>
              {JAWATAN.map((jawatan) => (
                <TouchableOpacity
                  key={jawatan}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, jawatan });
                    setShowJawatanDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{jawatan}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.inputLabel}>Nama Jawatan *</Text>
          <TextInput
            mode="outlined"
            value={formData.namaJawatan}
            onChangeText={(text) => setFormData({ ...formData, namaJawatan: text })}
            placeholder="Masukkan nama jawatan"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Gred Jawatan *</Text>
          <TextInput
            mode="outlined"
            value={formData.gredJawatan}
            onChangeText={(text) => setFormData({ ...formData, gredJawatan: text })}
            placeholder="Masukkan gred jawatan"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Waktu Bekerja *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowWaktuDropdown(!showWaktuDropdown)}
          >
            <Text style={formData.waktuBekerja ? styles.dropdownText : styles.dropdownPlaceholder}>
              {formData.waktuBekerja || '— Sila Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showWaktuDropdown && (
            <View style={styles.dropdownMenu}>
              {WAKTU_BEKERJA.map((waktu) => (
                <TouchableOpacity
                  key={waktu}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, waktuBekerja: waktu });
                    setShowWaktuDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{waktu}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.inputLabel}>Alamat Emel Rasmi di Agensi Lama</Text>
          <TextInput
            mode="outlined"
            value={formData.alamatEmelLama}
            onChangeText={(text) => setFormData({ ...formData, alamatEmelLama: text })}
            placeholder="Masukkan alamat emel lama"
            placeholderTextColor={MUTED}
            keyboardType="email-address"
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Cadangan Username *</Text>
          <TextInput
            mode="outlined"
            value={formData.cadanganUsername}
            onChangeText={(text) => setFormData({ ...formData, cadanganUsername: text })}
            placeholder="Masukkan cadangan username"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Maklumat Aduan/Permohonan</Text>
          <Text style={styles.subtitle}>Sila pastikan semua ruangan di bawah diisi</Text>

          <Text style={styles.inputLabel}>Unit/Jabatan *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowUnitDropdown(!showUnitDropdown)}
          >
            <Text style={formData.unit ? styles.dropdownText : styles.dropdownPlaceholder}>
              {formData.unit || '— Sila Pilih —'}
            </Text>
            <Ionicons name="chevron-down" size={20} color={MUTED} />
          </TouchableOpacity>

          {showUnitDropdown && (
            <ScrollView style={styles.dropdownMenu} nestedScrollEnabled={true}>
              {UNITS.map((unit) => (
                <TouchableOpacity
                  key={unit}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setFormData({ ...formData, unit });
                    setShowUnitDropdown(false);
                  }}
                >
                  <Text style={styles.dropdownItemText}>{unit}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          <Text style={styles.inputLabel}>Lokasi Penempatan *</Text>
          <TextInput
            mode="outlined"
            value={formData.lokasiPenempatan}
            onChangeText={(text) => setFormData({ ...formData, lokasiPenempatan: text })}
            placeholder="Masukkan lokasi penempatan"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <TouchableOpacity
            style={[styles.primaryButton, isSubmitting && styles.primaryButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.primaryButtonText}>
              {isSubmitting ? 'Menghantar...' : 'Hantar Permohonan'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 20, marginHorizontal: 24, marginTop: 24 },
  center: { alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FDE9DF', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700', color: TEXT_COLOR, textAlign: 'center' },
  subtitle: { fontSize: 14, color: MUTED, textAlign: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR, marginBottom: 8 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#fff' },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 16, backgroundColor: '#fff' },
  dropdownText: { fontSize: 14, color: TEXT_COLOR },
  dropdownPlaceholder: { fontSize: 14, color: MUTED },
  dropdownMenu: { backgroundColor: '#fff', borderRadius: 12, marginTop: 8, borderWidth: 1, borderColor: '#E5E7EB', maxHeight: 200 },
  dropdownItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dropdownItemText: { fontSize: 14, color: TEXT_COLOR },
  infoBox: { backgroundColor: '#EFF6FF', borderRadius: 12, padding: 16, marginBottom: 16 },
  infoText: { fontSize: 13, color: '#1E40AF', lineHeight: 20 },
  primaryButton: { backgroundColor: PRIMARY, borderRadius: 20, paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  primaryButtonDisabled: { backgroundColor: '#9CA3AF' },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});