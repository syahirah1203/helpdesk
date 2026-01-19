import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#D36B34';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';

interface HelpdeskOption {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
}

const HELPDESK_OPTIONS: HelpdeskOption[] = [
  {
    id: 'ustm',
    title: 'USTM Helpdesk',
    subtitle: 'Sistem Bantuan ICT',
    icon: 'laptop-outline',
  },
  {
    id: 'ups',
    title: 'UPS Helpdesk',
    subtitle: 'Bantuan Sistem UPS',
    icon: 'battery-charging-outline',
  },
  {
    id: 'nadopod',
    title: 'Borang NADOPOD',
    subtitle: 'Permohonan dan Dokumen',
    icon: 'document-text-outline',
  },
  {
    id: 'other',
    title: 'Lain-lain',
    subtitle: 'Bantuan umum',
    icon: 'help-circle-outline',
  },
];

export default function PilihHelpdeskScreen() {
  const handleSelectHelpdesk = (helpdeskId: string) => {
    router.push({
      pathname: '/aduan-baru',
      params: { helpdesk: helpdeskId },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* Smooth Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={24} color={TEXT_COLOR} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Pilih Helpdesk</Text>
            <Text style={styles.headerSubtitle}>
              Sila pilih helpdesk yang ingin anda buka aduan
            </Text>
          </View>
          <View style={styles.headerRightSpacer} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {HELPDESK_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              activeOpacity={0.9}
              style={styles.helpdeskCard}
              onPress={() => handleSelectHelpdesk(option.id)}
            >
              <View style={styles.helpdeskCardContent}>
                <View style={styles.iconContainer}>
                  <Ionicons name={option.icon as any} size={28} color={PRIMARY} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.helpdeskTitle}>{option.title}</Text>
                  <Text style={styles.helpdeskSubtitle}>{option.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  container: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    marginRight: 12,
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
  headerRightSpacer: {
    width: 36,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  helpdeskCard: {
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
    elevation: 3,
  },
  helpdeskCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  helpdeskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 4,
  },
  helpdeskSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
});

