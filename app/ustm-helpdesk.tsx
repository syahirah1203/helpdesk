import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

const JENIS_ADUAN = [
  { id: 'capaian-rangkaian', name: 'Capaian Rangkaian', icon: 'wifi-outline' },
  { id: 'cidos', name: 'CIDOS', icon: 'school-outline' },
  { id: 'daftar-wifi', name: 'Daftar Servis WIFI', icon: 'wifi' },
  { id: 'emel-mygovuc', name: 'E-mel MyGovUC', icon: 'mail-outline' },
  { id: 'google-workspace', name: 'Google Workspace For Education', icon: 'logo-google' },
  { id: 'instalasi', name: 'Instalasi Perisian', icon: 'download-outline' },
  { id: 'hilang-peralatan', name: 'Kehilangan Peralatan ICT', icon: 'alert-circle-outline' },
  { id: 'rosak-peralatan', name: 'Kerosakkan Peralatan ICT', icon: 'construct-outline' },
  { id: 'lain-lain', name: 'Lain-lain Aduan', icon: 'chatbox-ellipses-outline' },
  { id: 'web-polimas', name: 'Laman Web POLIMAS', icon: 'globe-outline' },
  { id: 'msoffice-teams', name: 'Microsoft Office 365/Teams', icon: 'logo-microsoft' },
  { id: 'mymohes', name: 'MyMohes', icon: 'document-text-outline' },
  { id: 'permohonan-username', name: 'Permohonan Username Staf Baru', icon: 'person-add-outline' },
  { id: 'pinjaman-peralatan', name: 'Pinjaman Peralatan ICT', icon: 'laptop-outline' },
  { id: 'sistem-ebooking', name: 'Sistem eBooking', icon: 'bookmark-outline' },
  { id: 'sistem-ekehadiran', name: 'Sistem eKehadiran', icon: 'checkbox-outline' },
  { id: 'pengurusan-aset', name: 'Sistem Pengurusan Aset', icon: 'briefcase-outline' },
  { id: 'sistem-spmp', name: 'Sistem SPMP', icon: 'ribbon-outline' },
];

export default function USTMHelpdeskScreen() {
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
    router.push('/semak-aduan');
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
    case 'capaian-rangkaian':
      router.push({
        pathname: '/forms/capaian-rangkaian',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'cidos':
      router.push({
        pathname: '/forms/cidos',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'daftar-wifi':
      router.push({
        pathname: '/forms/daftar-wifi',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'emel-mygovuc':
      router.push({
        pathname: '/forms/emel-mygovuc',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'google-workspace':
      router.push({
        pathname: '/forms/google-workspace',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'instalasi':
      router.push({
        pathname: '/forms/instalasi',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'hilang-peralatan':
      router.push({
        pathname: '/forms/hilang-peralatan',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'rosak-peralatan':
      router.push({
        pathname: '/forms/rosak-peralatan',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'web-polimas':
      router.push({
        pathname: '/forms/web-polimas',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'msoffice-teams':
      router.push({
        pathname: '/forms/msoffice-teams',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'mymohes':
      router.push({
        pathname: '/forms/mymohes',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'permohonan-username':
      router.push({
        pathname: '/forms/permohonan-username',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'pinjaman-peralatan':
      router.push({
        pathname: '/forms/pinjaman-peralatan',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'sistem-ebooking':
      router.push({
        pathname: '/forms/sistem-ebooking',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'sistem-ekehadiran':
      router.push({
        pathname: '/forms/sistem-ekehadiran',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'pengurusan-aset':
      router.push({
        pathname: '/forms/pengurusan-aset',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'sistem-spmp':
      router.push({
        pathname: '/forms/sistem-spmp',
        params: { 
          nama: userInfo.nama,
          emel: userInfo.emel,
          noTelefon: userInfo.noTelefon,
        }
      });
      break;

    case 'lain-lain':
    default:
      router.push({
        pathname: '/forms/lain-lain-aduan',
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
        <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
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
              placeholderTextColor='#6B7280'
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
              placeholderTextColor='#6B7280'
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
              placeholderTextColor='#6B7280'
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
            style={styles.primaryButton}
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
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>USTM Helpdesk</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Overview Card */}
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="desktop-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Helpdesk ICT POLIMAS</Text>
            <Text style={styles.subtitle}>
              Laporkan isu ICT dan jejak status aduan anda
            </Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>03</Text>
              <Text style={styles.statLabel}>Aduan Aktif</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>12</Text>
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
                Laporkan masalah ICT anda dalam beberapa langkah sahaja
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
            <Text style={styles.noticeTitle}>Makluman Tempoh Tindakan</Text>
          </View>
          
          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              Maklum balas aduan adalah dalam tempoh satu (1) hari bekerja
            </Text>
          </View>
          
          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              Tindakan diagnosis kerosakan adalah dalam tempoh tiga (3) hari bekerja
            </Text>
          </View>
          
          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              Pembaikan terus kerosakan adalah dalam tempoh tiga (3) hari bekerja yang tidak melibatkan penggantian dan naiktaraf
            </Text>
          </View>
          
          <View style={styles.noticeItem}>
            <View style={styles.noticeBullet} />
            <Text style={styles.noticeText}>
              Pembaikan kerosakan yang melibatkan penggantian dan naiktaraf adalah dalam tempoh tiga (3) hari bekerja bermula selepas selesai urusan perolehan sekiranya berkaitan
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
    backgroundColor: '#FDE9DF',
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
    backgroundColor: '#FDE9DF',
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
    backgroundColor: '#FFFBEB',
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 24,
    marginTop: 24,
    borderWidth: 1,
    borderColor: '#FCD34D',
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
    color: '#92400E',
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
    backgroundColor: '#FFF7F3',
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
    backgroundColor: '#FDE9DF',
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
    color: "#9CA3AF",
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
  primaryButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});