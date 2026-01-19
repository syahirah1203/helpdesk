import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Text } from 'react-native-paper';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

type ComplaintStatus = 'Diterima' | 'Dalam Proses' | 'Selesai';

interface Complaint {
  id: string;
  title: string;
  date: string;
  category: string;
  status: ComplaintStatus;
  helpdesk: string;
}

const PRIMARY = '#D36B34';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

// Sample data - replace with API call
const ALL_COMPLAINTS: Complaint[] = [
  {
    id: '1',
    title: 'Kerosakan Lampu di Makmal 3',
    date: '02 Jan 2026',
    category: 'Perkakasan',
    status: 'Dalam Proses',
    helpdesk: 'USTM Helpdesk',
  },
  {
    id: '2',
    title: 'Internet Perlahan di Blok A',
    date: '31 Dis 2025',
    category: 'Rangkaian',
    status: 'Diterima',
    helpdesk: 'UPS Helpdesk',
  },
  {
    id: '3',
    title: 'Masalah Login Sistem USTM',
    date: '28 Dis 2025',
    category: 'Sistem',
    status: 'Selesai',
    helpdesk: 'USTM Helpdesk',
  },
  {
    id: '4',
    title: 'Printer Tidak Berfungsi',
    date: '27 Dis 2025',
    category: 'Perkakasan',
    status: 'Selesai',
    helpdesk: 'USTM Helpdesk',
  },
  {
    id: '5',
    title: 'Masalah Sambungan Wi-Fi',
    date: '26 Dis 2025',
    category: 'Rangkaian',
    status: 'Dalam Proses',
    helpdesk: 'UPS Helpdesk',
  },
];

function getStatusStyles(status: ComplaintStatus) {
  switch (status) {
    case 'Diterima':
      return {
        pillBackground: '#ECFDF3',
        pillText: '#166534',
        dot: '#22C55E',
      };
    case 'Dalam Proses':
      return {
        pillBackground: '#FFFBEB',
        pillText: '#92400E',
        dot: '#F59E0B',
      };
    case 'Selesai':
    default:
      return {
        pillBackground: '#EFF6FF',
        pillText: '#1D4ED8',
        dot: '#3B82F6',
      };
  }
}

export default function AduanScreen() {
  const activeCount = ALL_COMPLAINTS.filter((c) => c.status !== 'Selesai').length;
  const completedThisMonth = ALL_COMPLAINTS.filter((c) => c.status === 'Selesai').length;

  const renderComplaint = ({ item }: { item: Complaint }) => {
    const statusStyles = getStatusStyles(item.status);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.complaintCard}
        onPress={() => {
          // TODO: navigate to complaint details
        }}
      >
        {/* Left icon bubble */}
        <View style={styles.complaintIconContainer}>
          <Ionicons name="construct-outline" size={22} color={PRIMARY} />
        </View>

        {/* Main content */}
        <View style={styles.complaintContent}>
          <View style={styles.complaintHeader}>
            <View style={styles.complaintTitleContainer}>
              <Text style={styles.complaintTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.complaintHelpdesk}>{item.helpdesk}</Text>
            </View>

            {/* Status pill */}
            <View
              style={[
                styles.statusPill,
                { backgroundColor: statusStyles.pillBackground },
              ]}
            >
              <View
                style={[styles.statusDot, { backgroundColor: statusStyles.dot }]}
              />
              <Text style={[styles.statusText, { color: statusStyles.pillText }]}>
                {item.status}
              </Text>
            </View>
          </View>

          <Text style={styles.complaintMeta}>
            {item.date} · {item.category}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoiding}
      >
        <View style={styles.container}>
          {/* Smooth Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <Text style={styles.headerTitle}>Status Aduan</Text>
              <Text style={styles.headerSubtitle}>Semua aduan dari semua helpdesk</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.searchButton}
              onPress={() => router.push('/semak-aduan')}
            >
              <Ionicons name="search-outline" size={20} color={PRIMARY} />
            </TouchableOpacity>
          </View>

          {/* Content area */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Summary card */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryHeader}>
                <View>
                  <Text style={styles.summaryLabel}>Status Aduan Terkini</Text>
                  <View style={styles.summaryValueRow}>
                    <Text style={styles.summaryMainValue}>{activeCount}</Text>
                    <Text style={styles.summarySubValue}>Aduan Aktif</Text>
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => {
                    // Scroll to top or refresh
                  }}
                >
                  <Ionicons name="refresh-outline" size={20} color={PRIMARY} />
                </TouchableOpacity>
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.summaryFooter}>
                <View>
                  <Text style={styles.summaryFooterLabel}>Selesai Bulan Ini</Text>
                  <Text style={styles.summaryFooterValue}>{completedThisMonth}</Text>
                </View>
                <View>
                  <Text style={styles.summaryFooterLabel}>Purata Masa Respon</Text>
                  <Text style={styles.summaryFooterValue}>2 jam</Text>
                </View>
              </View>
            </View>

            {/* "Aduan Baru" primary action */}
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.primaryActionButton}
              onPress={() => router.push('/pilih-helpdesk')}
            >
              <Ionicons name="add" size={20} color="#FFFFFF" />
              <Text style={styles.primaryActionText}>Aduan Baru</Text>
            </TouchableOpacity>

            {/* All complaints list */}
            <View style={styles.listHeaderRow}>
              <Text style={styles.listTitle}>Semua Aduan</Text>
              <Text style={styles.listCount}>{ALL_COMPLAINTS.length} aduan</Text>
            </View>

            <FlatList
              data={ALL_COMPLAINTS}
              keyExtractor={(item) => item.id}
              renderItem={renderComplaint}
              scrollEnabled={false}
              contentContainerStyle={styles.complaintListContainer}
            />
          </ScrollView>

          {/* Bottom navigation */}
          <View style={styles.bottomNav}>
            <TouchableOpacity
              style={styles.bottomNavItem}
              activeOpacity={0.8}
              onPress={() => router.push('/home')}
            >
              <Ionicons name="home" size={24} color="#9CA3AF" />
              <View style={[styles.bottomNavDot, { backgroundColor: 'transparent' }]} />
              <Text style={styles.bottomNavLabel}>Utama</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.bottomNavItem} activeOpacity={0.8}>
              <Ionicons name="clipboard-outline" size={24} color={PRIMARY} />
              <View style={[styles.bottomNavDot, { backgroundColor: PRIMARY }]} />
              <Text style={[styles.bottomNavLabel, { color: PRIMARY }]}>Aduan</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bottomNavItem}
              activeOpacity={0.8}
              onPress={() => {
                // TODO: navigate to profile
              }}
            >
              <Ionicons name="person-circle-outline" size={24} color="#9CA3AF" />
              <View style={[styles.bottomNavDot, { backgroundColor: 'transparent' }]} />
              <Text style={styles.bottomNavLabel}>Profil</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_COLOR,
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: '#6B7280',
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 120,
  },
  summaryCard: {
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
    marginBottom: 18,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: '#6B7280',
    fontWeight: '600',
  },
  summaryValueRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginTop: 8,
  },
  summaryMainValue: {
    fontSize: 36,
    fontWeight: '800',
    color: TEXT_COLOR,
  },
  summarySubValue: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 4,
  },
  summaryDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E7EB',
    marginTop: 14,
    marginBottom: 12,
  },
  summaryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryFooterLabel: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  summaryFooterValue: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_COLOR,
  },
  primaryActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 24,
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    paddingHorizontal: 20,
    shadowColor: PRIMARY,
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 18,
    elevation: 8,
    marginBottom: 22,
  },
  primaryActionText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_COLOR,
  },
  listCount: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  complaintListContainer: {
    paddingBottom: 24,
  },
  complaintCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,
  },
  complaintIconContainer: {
    marginRight: 12,
    padding: 8,
    borderRadius: 999,
    backgroundColor: '#FDE9DF',
  },
  complaintContent: {
    flex: 1,
  },
  complaintHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  complaintTitleContainer: {
    flex: 1,
    marginRight: 8,
  },
  complaintTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 2,
  },
  complaintHelpdesk: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  complaintMeta: {
    fontSize: 12,
    color: '#6B7280',
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 32,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  bottomNavItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomNavDot: {
    marginTop: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  bottomNavLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '500',
    color: '#9CA3AF',
  },
});

