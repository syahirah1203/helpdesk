import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

const STEPS = [
  {
    number: '1',
    title: 'Pengguna Sistem',
    description:
      'Modul ini terbuka untuk semua Kakitangan dan Pelajar POLIMAS yang ingin membuat aduan berkaitan ICT, kemudahan infra, elektrik dan mekanikal.',
    icon: 'people-outline',
    color: '#3B82F6',
  },
  {
    number: '2',
    title: 'Pilih Jenis Helpdesk',
    description:
      'Pilih jenis helpdesk:\n• USTM Helpdesk – Aduan ICT\n• UPS Helpdesk – Aduan Kemudahan',
    icon: 'layers-outline',
    color: '#F59E0B',
  },
  {
    number: '3',
    title: 'Isi Borang Aduan',
    description:
      'Lengkapkan maklumat wajib seperti nama, emel, telefon, lokasi dan keterangan aduan.',
    icon: 'create-outline',
    color: '#10B981',
  },
  {
    number: '4',
    title: 'Hantar Aduan',
    description:
      'Klik “Hantar Aduan”. Nombor rujukan akan dipaparkan untuk simpanan.',
    icon: 'checkmark-done-outline',
    color: '#8B5CF6',
  },
  {
    number: '5',
    title: 'Notifikasi E-mel',
    description:
      'E-mel notifikasi akan dihantar. Jangan balas emel tersebut.\n\nNota: Fungsi ini belum tersedia dalam versi demo ini kerana sistem belum mempunyai backend.',
    icon: 'mail-outline',
    color: '#EC4899',
  },
  {
    number: '6',
    title: 'Semak Status Aduan',
    description:
      'Gunakan menu “Semak Aduan” dengan emel dan nombor rujukan.',
    icon: 'search-outline',
    color: '#06B6D4',
  },
  {
    number: '7',
    title: 'Maklumat Aduan',
    description:
      'Paparan status, maklumat aduan, bahagian terlibat dan tarikh.',
    icon: 'document-text-outline',
    color: '#EF4444',
  },
  {
    number: '8',
    title: 'Beri Maklum Balas',
    description:
      'Maklum balas tambahan boleh diberi walaupun aduan telah ditutup.',
    icon: 'chatbubble-ellipses-outline',
    color: '#14B8A6',
  },
]; 

export default function ManualPenggunaScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <LinearGradient
        colors={[PRIMARY, '#E88B5C']}
        style={styles.header}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Manual Pengguna</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Intro */}
        <View style={styles.card}>
          <View style={styles.center}>
            <View style={styles.iconCircle}>
              <Ionicons name="book-outline" size={32} color={PRIMARY} />
            </View>
            <Text style={styles.title}>Panduan Penggunaan</Text>
            <Text style={styles.subtitle}>Sistem Helpdesk POLIMAS</Text>
          </View>

          <Text style={styles.paragraph}>
            Panduan lengkap untuk menggunakan Sistem Helpdesk POLIMAS. Ikuti
            langkah-langkah di bawah untuk membuat dan menyemak aduan anda.
          </Text>
        </View>

        {/* Steps */}
        <Text style={styles.sectionTitle}>Langkah-langkah Penggunaan</Text>

        {STEPS.map((step) => (
          <View key={step.number} style={styles.stepCard}>
            <View
              style={[
                styles.stepNumber,
                { backgroundColor: `${step.color}22` },
              ]}
            >
              <Text style={{ color: step.color, fontWeight: '700' }}>
                {step.number}
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <View style={styles.stepHeader}>
                <Ionicons
                  name={step.icon as any}
                  size={20}
                  color={step.color}
                />
                <Text style={styles.stepTitle}>{step.title}</Text>
              </View>

              <Text style={styles.stepDescription}>{step.description}</Text>
            </View>
          </View>
        ))}

        {/* Contact */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Perlukan Bantuan?</Text>
          <Text style={styles.paragraph}>
            Jika anda memerlukan bantuan lanjut, sila hubungi pasukan sokongan
            POLIMAS.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push('/hubungi-kami')}
          >
            <Text style={styles.primaryButtonText}>Hubungi Kami</Text>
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
  },
  paragraph: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 20,
    marginTop: 5,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginHorizontal: 24,
    marginTop: 12,
    marginBottom: 12,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 12,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepTitle: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_COLOR,
  },
  stepDescription: {
    fontSize: 14,
    color: MUTED,
    lineHeight: 20,
  },
  primaryButton: {
    marginTop: 16,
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
