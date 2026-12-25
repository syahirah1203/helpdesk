import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Checkbox, Text, TextInput } from 'react-native-paper';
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

export default function DaftarWifiForm() {
  const params = useLocalSearchParams();

  const userInfo = {
    nama: params.nama as string,
    emel: params.emel as string,
    noTelefon: params.noTelefon as string,
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nomorMatrik: '',
    nomorIC: '',
    program: '',
    intake: '',
    masalahWifi: '', 
    lainLainKeterangan: '',
    unit: '',
    lokasiKerosakan: '',
    kategoriPengguna: '',
    keteranganAduan: '',
  });

  const handleSubmit = async () => {
    if (!formData.nomorMatrik || !formData.nomorIC || !formData.program || !formData.intake || !formData.unit || !formData.kategoriPengguna || !formData.lokasiKerosakan || !formData.keteranganAduan) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan yang bertanda *');
      return;
    }

    // Generate ticket number (timestamp-based)
    const ticketNumber = Math.floor(10000 + Math.random() * 90000).toString();
    const descriptionLines = [
      `No. Matrik: ${formData.nomorMatrik}`,
      `No. Kad Pengenalan: ${maskKadPengenalan(formData.nomorIC)}`,
      `Program: ${formData.program}`,
      `Intake: ${formData.intake}`,
      'Masalah Wifi: ' + (formData.masalahWifi === 'lainLain' ? `Lain-lain - ${formData.lainLainKeterangan}` : formData.masalahWifi),
      `Keterangan: ${formData.keteranganAduan}`,
    ];

    // Prepare data
    const completeData = {
      ticketNumber,
      email: userInfo.emel,
      name: userInfo.nama,
      phone: userInfo.noTelefon,
      category: 'Daftar Servis WIFI',
      subcategory: '-',
      kategoriPengguna: formData.kategoriPengguna,
      unit: formData.unit,
      location: formData.lokasiKerosakan || '',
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
                  nomorMatrik: '',
                  nomorIC: '',
                  program: '',
                  intake: '',
                  masalahWifi: '', 
                  lainLainKeterangan: '',
                  unit: '',
                  lokasiKerosakan: '',
                  kategoriPengguna: '',
                  keteranganAduan: '',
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
  const [showKategoriDropdown, setShowKategoriDropdown] = useState(false);
  const KATEGORI_PENGGUNA = ['Kakitangan', 'Pelajar'];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Daftar Servis WIFI</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="wifi" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Maklumat WiFi Pelajar</Text>
          </View>

          <Text style={styles.inputLabel}>No. Matrik (Username) *</Text>
          <TextInput
            mode="outlined"
            value={formData.nomorMatrik}
            onChangeText={(text) => setFormData({ ...formData, nomorMatrik: text })}
            placeholder="Masukkan nombor matrik"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>No. IC (Katalaluan) *</Text>
          <TextInput
            mode="outlined"
            value={formData.nomorIC}
            onChangeText={(text) => setFormData({ ...formData, nomorIC: text })}
            placeholder="Masukkan nombor kad pengenalan"
            placeholderTextColor={MUTED}
            keyboardType="numeric"
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Program *</Text>
          <TextInput
            mode="outlined"
            value={formData.program}
            onChangeText={(text) => setFormData({ ...formData, program: text })}
            placeholder="Masukkan program"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Intake *</Text>
          <TextInput
            mode="outlined"
            value={formData.intake}
            onChangeText={(text) => setFormData({ ...formData, intake: text })}
            placeholder="Masukkan intake"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Masalah WiFi *</Text>
          <View style={styles.checkboxContainer}>
            <View style={styles.checkboxRow}>
              <Checkbox.Android
                status={formData.masalahWifi === 'daftarWifi' ? 'checked' : 'unchecked'}
                onPress={() => setFormData({ ...formData, masalahWifi: 'daftarWifi', lainLainKeterangan: '' })}
                color={PRIMARY}
              />
              <Text style={styles.checkboxLabel}>Daftar Wifi</Text>
            </View>

            <View style={styles.checkboxRow}>
              <Checkbox.Android
                status={formData.masalahWifi === 'lainLain' ? 'checked' : 'unchecked'}
                onPress={() => setFormData({ ...formData, masalahWifi: 'lainLain' })}
                color={PRIMARY}
              />
              <Text style={styles.checkboxLabel}>Lain-lain Aduan WiFi</Text>
            </View>

            {formData.masalahWifi === 'lainLain' && (
              <TextInput
                mode="outlined"
                value={formData.lainLainKeterangan}
                onChangeText={(text) => setFormData({ ...formData, lainLainKeterangan: text })}
                placeholder="Sila nyatakan masalah lain"
                placeholderTextColor={MUTED}
                style={[styles.input, { marginTop: 8 }]}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
                multiline
                numberOfLines={3}
              />
            )}
          </View>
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

          <Text style={styles.inputLabel}>Lokasi Kerosakan *</Text>
          <TextInput
            mode="outlined"
            value={formData.lokasiKerosakan}
            onChangeText={(text) => setFormData({ ...formData, lokasiKerosakan: text })}
            placeholder="Masukkan lokasi kerosakan"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Kategori Pengguna *</Text>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setShowKategoriDropdown(!showKategoriDropdown)}
          >
            <Text style={formData.kategoriPengguna ? styles.dropdownText : styles.dropdownPlaceholder}>
              {formData.kategoriPengguna || '— Sila Pilih —'}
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
                  <Text style={styles.dropdownItemText}>{kategori}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <Text style={styles.inputLabel}>Keterangan Aduan *</Text>
          <TextInput
            mode="outlined"
            multiline
            numberOfLines={6}
            value={formData.keteranganAduan}
            onChangeText={(text) => setFormData({ ...formData, keteranganAduan: text })}
            placeholder="Sila jangan tinggalkan kosong dan masukkan keterangan aduan di sini."
            placeholderTextColor={MUTED}
            style={[styles.input, styles.textArea]}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <TouchableOpacity style={styles.fileButton}>
            <Ionicons name="attach-outline" size={20} color={PRIMARY} />
            <Text style={styles.fileButtonText}>Lampirkan Fail (Opsional)</Text>
          </TouchableOpacity>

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

const styles = StyleSheet.create({
  header: { paddingHorizontal: 24, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  backButton: { width: 40, height: 40, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  card: { backgroundColor: '#fff', borderRadius: 24, padding: 20, marginHorizontal: 24, marginTop: 24 },
  center: { alignItems: 'center', marginBottom: 20 },
  iconCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FDE9DF', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700', color: TEXT_COLOR },
  subtitle: { fontSize: 14, color: MUTED, textAlign: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR, marginBottom: 8 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#fff' },
  textArea: { minHeight: 120 },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 16, backgroundColor: '#fff' },
  dropdownText: { fontSize: 14, color: TEXT_COLOR },
  dropdownPlaceholder: { fontSize: 14, color: MUTED },
  dropdownMenu: { backgroundColor: '#fff', borderRadius: 12, marginTop: 8, borderWidth: 1, borderColor: '#E5E7EB', maxHeight: 200 },
  dropdownItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dropdownItemText: { fontSize: 14, color: TEXT_COLOR },
  checkboxContainer: { marginTop: 8 },
  checkboxRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  checkboxLabel: { fontSize: 14, color: TEXT_COLOR, marginLeft: 8 },
  fileButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: PRIMARY, borderStyle: 'dashed', padding: 12, borderRadius: 12, marginTop: 16, marginBottom: 16 },
  fileButtonText: { color: PRIMARY, marginLeft: 8 },
  primaryButton: { backgroundColor: PRIMARY, borderRadius: 20, paddingVertical: 14, alignItems: 'center' },
  primaryButtonDisabled: { backgroundColor: '#9CA3AF' },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});