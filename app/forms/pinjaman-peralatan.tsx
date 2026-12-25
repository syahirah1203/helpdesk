import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Checkbox, Text, TextInput } from 'react-native-paper';
import { api } from '@/config/api';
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

export default function PinjamanPeralatanForm() {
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
    laptop: '',
    pencetak: '',
    lainLain: '',
    tarikhDiperlukan: '',
    tarikhDipulangkan: '',
    lokasiPinjaman: '',
    catatan: '',
    persetujuan: false,
  });

  const handleSubmit = async () => {
    if (!formData.unit || !formData.lokasiKerosakan || !formData.kategoriPengguna || !formData.tarikhDiperlukan || !formData.tarikhDipulangkan || !formData.lokasiPinjaman || !formData.catatan || !formData.persetujuan) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan yang bertanda *');
      return;
    }

    // Generate ticket number (timestamp-based)
    const ticketNumber = Math.floor(10000 + Math.random() * 90000).toString();
    const descriptionLines = [
      'Bilangan Laptop: ' + (formData.laptop || 'Tiada'),
      'Bilangan Pencetak: ' + (formData.pencetak || 'Tiada'),
      'Lain-lain Peralatan: ' + (formData.lainLain || 'Tiada'),
      `Tarikh Diperlukan: ${formData.tarikhDiperlukan}`,
      `Tarikh Dipulangkan: ${formData.tarikhDipulangkan}`,
      `Lokasi Pinjaman: ${formData.lokasiPinjaman}`,
      `Catatan: ${formData.catatan}`,
    ];

    // Prepare data
    const completeData = {
      ticketNumber,
      email: userInfo.emel,
      name: userInfo.nama,
      phone: userInfo.noTelefon,
      category: 'Pinjaman Peralatan ICT',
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
                    unit: '',
                    lokasiKerosakan: '',
                    kategoriPengguna: '',
                    laptop: '',
                    pencetak: '',
                    lainLain: '',
                    tarikhDiperlukan: '',
                    tarikhDipulangkan: '',
                    lokasiPinjaman: '',
                    catatan: '',
                    persetujuan: false,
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
        <Text style={styles.headerTitle}>Pinjaman Peralatan ICT</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="laptop-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Maklumat Aduan/Permohonan</Text>
            <Text style={styles.subtitle}>
              Sila pastikan semua ruangan di bawah diisi
            </Text>
          </View>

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
            placeholder="Masukkan lokasi"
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
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Maklumat Pinjaman Peralatan ICT</Text>
          
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              Untuk makluman, USTM tiada LCD UNTUK DIPINJAMKAN buat masa ini.
            </Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Sila kemukakan dengan lengkap maklumat peralatan yang ingin dipinjam. Peminjam perlu hadir ke USTM untuk menandatangani Buku Daftar Pergerakan Harta Modal/Inventori KEW.PA-6.
            </Text>
          </View>

          <Text style={styles.inputLabel}>Laptop:</Text>
          <TextInput
            mode="outlined"
            value={formData.laptop}
            onChangeText={(text) => setFormData({ ...formData, laptop: text })}
            placeholder="Nyatakan bilangan laptop"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Pencetak:</Text>
          <TextInput
            mode="outlined"
            value={formData.pencetak}
            onChangeText={(text) => setFormData({ ...formData, pencetak: text })}
            placeholder="Nyatakan bilangan pencetak"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Lain-lain:</Text>
          <TextInput
            mode="outlined"
            value={formData.lainLain}
            onChangeText={(text) => setFormData({ ...formData, lainLain: text })}
            placeholder="Nyatakan peralatan lain"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Tarikh Diperlukan: *</Text>
          <TextInput
            mode="outlined"
            value={formData.tarikhDiperlukan}
            onChangeText={(text) => setFormData({ ...formData, tarikhDiperlukan: text })}
            placeholder="dd-mm-yyyy"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Tarikh Dipulangkan: *</Text>
          <TextInput
            mode="outlined"
            value={formData.tarikhDipulangkan}
            onChangeText={(text) => setFormData({ ...formData, tarikhDipulangkan: text })}
            placeholder="dd-mm-yyyy"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Lokasi Pinjaman *</Text>
          <TextInput
            mode="outlined"
            value={formData.lokasiPinjaman}
            onChangeText={(text) => setFormData({ ...formData, lokasiPinjaman: text })}
            placeholder="Masukkan lokasi pinjaman"
            placeholderTextColor={MUTED}
            style={styles.input}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <Text style={styles.inputLabel}>Catatan *</Text>
          <TextInput
            mode="outlined"
            multiline
            numberOfLines={4}
            value={formData.catatan}
            onChangeText={(text) => setFormData({ ...formData, catatan: text })}
            placeholder="Sila nyatakan lain-lain maklumat jika ada seperti bilangan unit/keperluan standby technical person dan sebagainya"
            placeholderTextColor={MUTED}
            style={[styles.input, styles.textArea]}
            outlineColor="#E5E7EB"
            activeOutlineColor={PRIMARY}
          />

          <View style={styles.perakuanBox}>
            <Text style={styles.perakuanTitle}>Perakuan Peminjam *</Text>
            <View style={styles.checkboxRow}>
              <Checkbox.Android
                status={formData.persetujuan ? 'checked' : 'unchecked'}
                onPress={() => setFormData({ ...formData, persetujuan: !formData.persetujuan })}
                color={PRIMARY}
              />
              <Text style={styles.checkboxLabel}>
                Saya bersetuju mematuhi peraturan yang telah ditetapkan dan akan bertanggungjawab ke atas kemudahan yang diberi.
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.primaryButton, (!formData.persetujuan || isSubmitting) && styles.primaryButtonDisabled]}
            onPress={handleSubmit}
            disabled={!formData.persetujuan || isSubmitting}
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
  title: { fontSize: 20, fontWeight: '700', color: TEXT_COLOR },
  subtitle: { fontSize: 14, color: MUTED, textAlign: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: TEXT_COLOR, marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: TEXT_COLOR, marginBottom: 8, marginTop: 16 },
  input: { backgroundColor: '#fff' },
  textArea: { minHeight: 100 },
  dropdown: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 16, backgroundColor: '#fff' },
  dropdownText: { fontSize: 14, color: TEXT_COLOR },
  dropdownPlaceholder: { fontSize: 14, color: MUTED },
  dropdownMenu: { backgroundColor: '#fff', borderRadius: 12, marginTop: 8, borderWidth: 1, borderColor: '#E5E7EB', maxHeight: 200 },
  dropdownItem: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  dropdownItemText: { fontSize: 14, color: TEXT_COLOR },
  warningBox: { backgroundColor: '#FEF3C7', borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#FCD34D' },
  warningText: { fontSize: 14, fontWeight: '700', color: '#92400E', lineHeight: 20 },
  infoBox: { backgroundColor: '#EFF6FF', borderRadius: 12, padding: 16, marginBottom: 16 },
  infoText: { fontSize: 13, color: '#1E40AF', lineHeight: 20 },
  perakuanBox: { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, marginTop: 16, marginBottom: 16 },
  perakuanTitle: { fontSize: 16, fontWeight: '700', color: TEXT_COLOR, marginBottom: 12 },
  checkboxRow: { flexDirection: 'row', alignItems: 'flex-start' },
  checkboxLabel: { fontSize: 14, color: TEXT_COLOR, marginLeft: 8, flex: 1, lineHeight: 20 },
  primaryButton: { backgroundColor: PRIMARY, borderRadius: 20, paddingVertical: 14, alignItems: 'center' },
  primaryButtonDisabled: { backgroundColor: '#D1D5DB' },
  primaryButtonText: { color: '#fff', fontSize: 15, fontWeight: '600' },
});