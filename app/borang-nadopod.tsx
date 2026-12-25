import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { Text } from 'react-native-paper';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

interface FormDocument {
  id: string;
  code: string;
  title: string;
  description: string;
  pdfUrl: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const NADOPOD_FORMS: FormDocument[] = [
  {
    id: '1',
    code: 'JKKP6',
    title: 'Borang Kemalangan dan Kejadian Berbahaya',
    description: 'Borang untuk melaporkan Kemalangan dan Kejadian berbahaya yang berlaku di tempat kerja anda',
    pdfUrl: 'https://helpdesk.polimas.edu.my/doc/JKKP6.pdf', // Replace with actual URL
    icon: 'alert-circle-outline',
  },
  {
    id: '2',
    code: 'JKKP7',
    title: 'Borang Keracunan atau Penyakit Berbahaya',
    description: 'Borang untuk melaporkan Keracunan atau Penyakit berbahaya yang berlaku di tempat kerja anda',
    pdfUrl: 'https://helpdesk.polimas.edu.my/doc/JKKP7.pdf', // Replace with actual URL
    icon: 'medical-outline',
  },
];

export default function BorangNADOPODScreen() {
  const [expandedInfo, setExpandedInfo] = useState(false);

  const handleOpenPDF = async (form: FormDocument) => {
    try {
      const supported = await Linking.canOpenURL(form.pdfUrl);
      
      if (supported) {
        await Linking.openURL(form.pdfUrl);
      } else {
        Alert.alert(
          'Tidak dapat membuka',
          'Aplikasi untuk membuka PDF tidak dijumpai',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error opening PDF:', error);
      Alert.alert(
        'Ralat',
        'Gagal membuka dokumen PDF. Sila cuba lagi.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleDownloadPDF = (form: FormDocument) => {
    Alert.alert(
      `Muat Turun ${form.code}`,
      `Adakah anda ingin membuka borang ${form.code}?`,
      [
        { text: 'Batal', style: 'cancel' },
        { 
          text: 'Buka', 
          onPress: () => handleOpenPDF(form),
          style: 'default'
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Borang NADOPOD</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header Card */}
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="document-text-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Borang NADOPOD</Text>
            <Text style={styles.subtitle}>
              Notifikasi Kemalangan, Kejadian Berbahaya,{'\n'}
              Penyakit Pekerjaan dan Keracunan
            </Text>
          </View>
        </View>

        {/* Forms List */}
        <Text style={styles.sectionTitle}>Pilih Borang</Text>

        {NADOPOD_FORMS.map((form) => (
          <TouchableOpacity
            key={form.id}
            style={styles.formCard}
            onPress={() => handleDownloadPDF(form)}
            activeOpacity={0.8}
          >
            <View style={styles.formIconContainer}>
              <Ionicons name={form.icon} size={28} color={PRIMARY} />
            </View>

            <View style={styles.formContent}>
              <View style={styles.formHeader}>
                <Text style={styles.formCode}>{form.code}</Text>
              </View>
              <Text style={styles.formTitle}>{form.title}</Text>
              <Text style={styles.formDescription}>{form.description}</Text>
            </View>

            <View style={styles.downloadButton}>
              <Ionicons name="download-outline" size={20} color={PRIMARY} />
            </View>
          </TouchableOpacity>
        ))}

        {/* Instructions Card */}
        <View style={styles.instructionCard}>
          <TouchableOpacity
            style={styles.instructionHeader}
            onPress={() => setExpandedInfo(!expandedInfo)}
            activeOpacity={0.8}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <Ionicons name="information-circle" size={24} color={PRIMARY} />
              <Text style={styles.instructionTitle}>Keterangan Lanjut</Text>
            </View>
            <Ionicons 
              name={expandedInfo ? 'chevron-up' : 'chevron-down'} 
              size={20} 
              color={MUTED} 
            />
          </TouchableOpacity>

          {expandedInfo && (
            <View style={styles.instructionContent}>
              <View style={styles.instructionItem}>
                <View style={styles.instructionBullet} />
                <Text style={styles.instructionText}>
                  Muat turun dan isi borang yang berkaitan dengan lengkap
                </Text>
              </View>

              <View style={styles.instructionItem}>
                <View style={styles.instructionBullet} />
                <Text style={styles.instructionText}>
                  Sila hantar borang yang telah diisi kepada Unit Keselamatan dan Kesihatan Pekerjaan (UKKP)
                </Text>
              </View>

              <View style={styles.instructionItem}>
                <View style={styles.instructionBullet} />
                <Text style={styles.instructionText}>
                  Borang hendaklah dihantar dalam tempoh 7 hari dari tarikh kejadian
                </Text>
              </View>

              <View style={styles.instructionItem}>
                <View style={styles.instructionBullet} />
                <Text style={styles.instructionText}>
                  Untuk pertanyaan lanjut, sila hubungi UKKP POLIMAS
                </Text>
              </View>

              <TouchableOpacity 
                style={styles.contactButton}
                onPress={() => Linking.openURL('https://polimas.mypolycc.edu.my/index.php/jabatan-unit/unit-unit/unit-keselamatan#borang')}
                >
                <Ionicons name="globe-outline" size={18} color={PRIMARY} />
                <Text style={styles.contactButtonText}>Laman Web UKKP</Text>
                </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Info Notice */}
        <View style={styles.noticeCard}>
          <View style={styles.noticeHeader}>
            <Ionicons name="shield-checkmark-outline" size={24} color={PRIMARY} />
            <Text style={styles.noticeTitle}>Keselamatan dan Kesihatan</Text>
          </View>
          <Text style={styles.noticeText}>
            Keselamatan dan kesihatan di tempat kerja adalah tanggungjawab bersama. 
            Sila laporkan sebarang kejadian atau kemalangan dengan segera untuk tindakan yang sewajarnya.
          </Text>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: MUTED,
    textAlign: 'center',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginHorizontal: 24,
    marginTop: 32,
    marginBottom: 16,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  formIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  formContent: {
    flex: 1,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  formCode: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
    backgroundColor: PRIMARY,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  formTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 4,
  },
  formDescription: {
    fontSize: 13,
    color: MUTED,
    lineHeight: 18,
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  instructionCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    marginHorizontal: 24,
    marginTop: 24,
    overflow: 'hidden',
  },
  instructionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  instructionContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  instructionItem: {
    flexDirection: 'row',
    marginTop: 12,
  },
  instructionBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PRIMARY,
    marginTop: 6,
    marginRight: 12,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: TEXT_COLOR,
    lineHeight: 20,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FDE9DF',
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY,
    marginLeft: 8,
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
    marginBottom: 12,
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  noticeText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 20,
  },
});