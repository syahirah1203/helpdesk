import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#2563EB'; // Blue theme for UPS
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

const JENIS_ADUAN = [
  { id: 'kebersihan', name: 'Kebersihan Bangunan dan Kawasan', icon: 'trash-outline' },
  { id: 'elektrikal', name: 'Kerosakan Elektrikal', icon: 'flash-outline' },
  { id: 'infrastruktur', name: 'Kerosakan Infrastruktur', icon: 'construct-outline' },
  { id: 'kenderaan', name: 'Kerosakan Kenderaan', icon: 'car-outline' },
  { id: 'mekanikal', name: 'Kerosakan Mekanikal', icon: 'cog-outline' },
  { id: 'perabot', name: 'Kerosakan Perabot', icon: 'cube-outline' },
  { id: 'lain', name: 'Lain-lain Kerosakan', icon: 'document-text-outline' },
];

export default function UPSHelpdeskScreen() {
  const [currentPage, setCurrentPage] = useState('main');
  const [formData, setFormData] = useState({
    nama: '',
    emel: '',
    noTelefon: '',
    jenisAduan: '',
  });

  const handleAduanBaru = () => {
    setCurrentPage('form');
  };

  const handleSemakAduan = () => {
    router.push('/semak-aduan-ups');
  };

  const handleJenisAduanSelect = (jenis: string) => {
    setFormData({ ...formData, jenisAduan: jenis });
  };

  const handleTeruskan = () => {
    // Pastikan semua field wajib diisi
    if (
      !formData.nama ||
      !formData.emel ||
      !formData.noTelefon ||
      !formData.jenisAduan
    ) {
      return;
    }

    const userInfo = {
      nama: formData.nama,
      emel: formData.emel,
      noTelefon: formData.noTelefon,
    };

    switch (formData.jenisAduan) {
      case 'kebersihan':
        router.push({
          pathname: '/forms/ups-kebersihan',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'elektrikal':
        router.push({
          pathname: '/forms/ups-elektrikal',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'infrastruktur':
        router.push({
          pathname: '/forms/ups-infrastruktur',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'kenderaan':
        router.push({
          pathname: '/forms/ups-kenderaan',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'mekanikal':
        router.push({
          pathname: '/forms/ups-mekanikal',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'perabot':
        router.push({
          pathname: '/forms/ups-perabot',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;

      case 'lain':
      default:
        router.push({
          pathname: '/forms/ups-lain-lain',
          params: { 
            nama: userInfo.nama,
            emel: userInfo.emel,
            noTelefon: userInfo.noTelefon,
          }
        });
        break;
    }
  };

  if (currentPage === 'form') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
        <LinearGradient colors={[PRIMARY, '#3B82F6']} style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setCurrentPage('main')}
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Aduan Baru</Text>
          <View style={{ width: 40 }} />
        </LinearGradient>

        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <View style={styles.card}>
            <View style={styles.center}>
              <View style={styles.iconCircle}>
                <Ionicons name="create-outline" size={32} color={PRIMARY} />
              </View>
              <Text style={styles.title}>Maklumat Aduan</Text>
              <Text style={styles.subtitle}>
                Sila lengkapkan maklumat di bawah
              </Text>
            </View>

            <Text style={styles.inputLabel}>Nama *</Text>
            <TextInput
              mode="outlined"
              value={formData.nama}
              onChangeText={(text) => setFormData({ ...formData, nama: text })}
              placeholder="Masukkan nama penuh"
              placeholderTextColor="#6B7280"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />

            <Text style={styles.inputLabel}>E-mel *</Text>
            <TextInput
              mode="outlined"
              value={formData.emel}
              onChangeText={(text) => setFormData({ ...formData, emel: text })}
              placeholder="nama@polimas.edu.my"
              placeholderTextColor="#6B7280"
              keyboardType="email-address"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />

            <Text style={styles.inputLabel}>No. Telefon *</Text>
            <TextInput
              mode="outlined"
              value={formData.noTelefon}
              onChangeText={(text) =>
                setFormData({ ...formData, noTelefon: text })
              }
              placeholder="0123456789"
              placeholderTextColor="#6B7280"
              keyboardType="phone-pad"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
            />
          </View>

          <Text style={styles.sectionTitle}>Pilih Jenis Aduan</Text>

          {JENIS_ADUAN.map((jenis, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.aduanCard,
                formData.jenisAduan === jenis.id && styles.aduanCardSelected,
              ]}
              onPress={() => handleJenisAduanSelect(jenis.id)}
            >
              <View style={styles.aduanCardLeft}>
                <View
                  style={[
                    styles.aduanIcon,
                    formData.jenisAduan === jenis.id && styles.aduanIconSelected,
                  ]}
                >
                  <Ionicons
                    name={jenis.icon as any}
                    size={20}
                    color={formData.jenisAduan === jenis.id ? '#fff' : PRIMARY}
                  />
                </View>
                <Text
                  style={[
                    styles.aduanText,
                    formData.jenisAduan === jenis.id && styles.aduanTextSelected,
                  ]}
                >
                  {jenis.name}
                </Text>
              </View>
              {formData.jenisAduan === jenis.id && (
                <Ionicons name="checkmark-circle" size={24} color={PRIMARY} />
              )}
            </TouchableOpacity>
          ))}

          <View style={{ marginHorizontal: 24, marginTop: 24 }}>
            <TouchableOpacity
              style={[
                styles.primaryButton,
                (!formData.nama || !formData.emel || !formData.noTelefon || !formData.jenisAduan) && 
                styles.primaryButtonDisabled
              ]}
              disabled={!formData.nama || !formData.emel || !formData.noTelefon || !formData.jenisAduan}
              onPress={handleTeruskan}
            >
              <Text style={styles.primaryButtonText}>Teruskan</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <LinearGradient colors={[PRIMARY, '#3B82F6']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>UPS Helpdesk</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Overview Card */}
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="hammer-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Helpdesk UPS POLIMAS</Text>
            <Text style={styles.subtitle}>
              Unit Pengurusan Sumber - Laporan Kerosakan dan Penyelenggaraan
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>05</Text>
              <Text style={styles.statLabel}>Aduan Aktif</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>18</Text>
              <Text style={styles.statLabel}>Selesai Bulan Ini</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <Text style={styles.sectionTitle}>Apa yang anda mahu lakukan?</Text>

        <TouchableOpacity
          style={[styles.card, { marginTop: 12 }]}
          onPress={handleAduanBaru}
        >
          <View style={styles.actionCardContent}>
            <View style={styles.actionIconCircle}>
              <Ionicons name="add-circle" size={24} color={PRIMARY} />
            </View>
            <View style={styles.actionTextContent}>
              <Text style={styles.actionTitle}>Buka Aduan Baru</Text>
              <Text style={styles.actionSubtitle}>
                Laporkan kerosakan infrastruktur, elektrikal, atau mekanikal
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={MUTED} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, { marginTop: 12 }]}
          onPress={handleSemakAduan}
        >
          <View style={styles.actionCardContent}>
            <View style={styles.actionIconCircle}>
              <Ionicons name="search-outline" size={24} color={PRIMARY} />
            </View>
            <View style={styles.actionTextContent}>
              <Text style={styles.actionTitle}>Semak Status Aduan</Text>
              <Text style={styles.actionSubtitle}>
                Masukkan nombor rujukan untuk melihat kemaskini terkini
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={MUTED} />
          </View>
        </TouchableOpacity>

        {/* Notice Card */}
        <View style={styles.noticeCard}>
          <View style={styles.noticeHeader}>
            <Ionicons name="information-circle" size={24} color={PRIMARY} />
            <Text style={styles.noticeTitle}>Kategori Aduan UPS</Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Kebersihan</Text> - Bangunan dan kawasan
            </Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Elektrikal</Text> - Lampu, suis, kipas, dll
            </Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Infrastruktur</Text> - Bangunan, jalan, paip, dll
            </Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Kenderaan</Text> - Penyelenggaraan kenderaan rasmi
            </Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Mekanikal</Text> - Aircond, lif, dan lain-lain
            </Text>
          </View>

          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              <Text style={{ fontWeight: '600' }}>Perabot</Text> - Meja, kerusi, almari
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 24,
    marginTop: 24,
  },
  center: {
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: TEXT_COLOR,
  },
  subtitle: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: PRIMARY,
  },
  statLabel: {
    fontSize: 12,
    color: MUTED,
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginHorizontal: 24,
    marginTop: 32,
    marginBottom: 12,
  },
  actionCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  actionTextContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
  },
  actionSubtitle: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
  },
  noticeCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 24,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#93C5FD',
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  noticeItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  noticeBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PRIMARY,
    marginTop: 6,
    marginRight: 12,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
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
  aduanCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  aduanCardSelected: {
    borderColor: PRIMARY,
    backgroundColor: '#EFF6FF',
  },
  aduanCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  aduanIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  aduanIconSelected: {
    backgroundColor: PRIMARY,
  },
  aduanText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
    flex: 1,
  },
  aduanTextSelected: {
    color: PRIMARY,
  },
  primaryButton: {
    backgroundColor: PRIMARY,
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});