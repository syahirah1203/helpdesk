import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#D36B34';
const MUTED = '#6B7280';
const TEXT = '#1F2937';

export default function HubungiKamiScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F8F9FA' }}>
      {/* Header */}
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Hubungi Kami</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Quick Contact */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Hubungi Kami Sekarang</Text>

          <View style={styles.contactRow}>
            <ContactCard
              icon="call"
              label="Telefon"
              color="#22C55E"
              onPress={() => Linking.openURL('tel:049146100')}
            />
            <ContactCard
              icon="mail"
              label="E-mel"
              color="#3B82F6"
              onPress={() =>
                Linking.openURL('mailto:aduan@polimas.edu.my')
              }
            />
            <ContactCard
              icon="globe"
              label="Laman Web"
              color="#6366F1"
              onPress={() =>
                Linking.openURL('https://polimas.mypolycc.edu.my/')
              }
            />
          </View>
        </View>

        {/* Maklumat Pejabat */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Maklumat Pejabat</Text>

          <InfoRow icon="business">
            <Text style={styles.bold}>Unit USTM</Text>
            <Text style={styles.muted}>Bersebelahan Dewan Sri Mas</Text>
          </InfoRow>

          <Divider />

          <InfoRow icon="location">
            <Text style={styles.bold}>
              Politeknik Sultan Abdul Halim Mu’adzam Shah
            </Text>
            <Text style={styles.muted}>
              Bandar Darulaman, 06000 Jitra, Kedah
            </Text>
            <TouchableOpacity onPress={() => Linking.openURL('https://maps.app.goo.gl/7LMaCugGVGprySNcA')}>
              <Text style={[styles.muted, { color: '#3B82F6', textDecorationLine: 'underline' }]}>Buka Peta</Text>
            </TouchableOpacity>
          </InfoRow>

          <Divider />

          <InfoRow icon="call">
            <Text style={styles.bold}>04-9146100</Text>
          </InfoRow>

          <Divider />

          <InfoRow icon="mail">
            <Text style={styles.bold}>helpdesk@polimas.edu.my</Text>
          </InfoRow>
        </View>

        {/* Waktu Operasi */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Waktu Operasi</Text>

          <TimeRow
            label="Ahad - Rabu"
            time="8:00 AM - 5:00 PM"
            icon="calendar"
          />
          <TimeRow
            label="Khamis"
            time="8:00 AM - 3:30 PM"
            icon="calendar"
          />
          <TimeRow
            label="Jumaat - Sabtu"
            time="Tutup"
            icon="close-circle"
            danger
          />
        </View>

        {/* Direktori */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Direktori Kakitangan</Text>

          <StaffCard
            name="En. Anuar Zain"
            role="Ketua Unit ICT"
          />
          <StaffCard
            name="Pn. Siti Nurhaliza"
            role="Pegawai Sokongan Teknikal"
          />
          <StaffCard
            name="En. Muhammad Hakim"
            role="Pembantu Teknikal"
          />
        </View>

        {/* Portal */}
        <TouchableOpacity
          style={styles.portalCard}
          activeOpacity={0.85}
          onPress={() => Linking.openURL('https://helpdesk.polimas.edu.my/')}
        >
          <View>
            <Text style={styles.portalTitle}>Lawati Portal Helpdesk</Text>
            <Text style={styles.portalLink}>helpdesk.polimas.edu.my</Text>
          </View>
          <Ionicons name="open-outline" size={20} color="#fff" />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

const ContactCard = ({ icon, label, color, onPress }: any) => (
  <TouchableOpacity style={styles.contactCard} onPress={onPress}>
    <View style={[styles.contactIcon, { backgroundColor: `${color}22` }]}>
      <Ionicons name={icon} size={22} color={color} />
    </View>
    <Text style={styles.contactLabel}>{label}</Text>
  </TouchableOpacity>
);

const InfoRow = ({ icon, children }: any) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={20} color={PRIMARY} />
    <View style={{ marginLeft: 12 }}>{children}</View>
  </View>
);

const TimeRow = ({ label, time, danger }: any) => (
  <View
    style={[
      styles.timeRow,
      danger && { backgroundColor: '#FEE2E2' },
    ]}
  >
    <Text style={[styles.bold, danger && { color: '#DC2626' }]}>
      {label}
    </Text>
    <Text style={[styles.muted, danger && { color: '#DC2626' }]}>
      {time}
    </Text>
  </View>
);

const StaffCard = ({ name, role, ext }: any) => (
  <View style={styles.staffCard}>
    <View style={styles.avatar}>
      <Ionicons name="person" size={20} color={PRIMARY} />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.bold}>{name}</Text>
      <Text style={styles.muted}>{role}</Text>
      <Text style={styles.ext}>Ext: {ext}</Text>
    </View>
  </View>
);

const Divider = () => <View style={styles.divider} />;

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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 12,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactCard: {
    alignItems: 'center',
    flex: 1,
  },
  contactIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  contactLabel: {
    fontSize: 13,
    color: TEXT,
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 12,
  },
  timeRow: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  staffCard: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    padding: 14,
    borderRadius: 16,
    marginBottom: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bold: {
    fontWeight: '700',
    color: TEXT,
  },
  muted: {
    color: MUTED,
    fontSize: 13,
  },
  ext: {
    color: PRIMARY,
    fontSize: 12,
    marginTop: 2,
  },
  portalCard: {
    marginHorizontal: 24,
    marginTop: 24,
    backgroundColor: PRIMARY,
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  portalTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  portalLink: {
    color: '#FFE4D6',
    fontSize: 13,
  },
  alert: {
    flexDirection: 'row',
    backgroundColor: '#FFFBEB',
    marginHorizontal: 24,
    marginTop: 16,
    padding: 16,
    borderRadius: 16,
  },
  alertText: {
    marginLeft: 10,
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
    flex: 1,
  },
});
