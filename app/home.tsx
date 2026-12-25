import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState, useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';

/* ================= TYPES ================= */

interface Complaint {
  id: string;
  uniqueId?: string;
  ticketNumber: string;
  category: string;
  subcategory?: string;
  status: string;
  dateSubmitted: string;
  description: string;
  department?: 'USTM' | 'UPS';
}

interface HelpdeskOption {
  id: string;
  title: string;
  route: string;
  icon: keyof typeof Ionicons.glyphMap;
}

/* ================= CONSTANTS ================= */

const PRIMARY = '#D36B34';
const BACKGROUND = '#F5F5F5';
const TEXT_COLOR = '#1F2937';

/* ================= DATA ================= */

const HELP_OPTIONS: HelpdeskOption[] = [
  {
    id: 'manual',
    title: 'Manual\nPengguna',
    route: '/manual-pengguna',
    icon: 'book-outline',
  },
  {
    id: 'ustm',
    title: 'USTM\nHelpdesk',
    route: '/ustm-helpdesk',
    icon: 'desktop-outline',
  },
  {
    id: 'ups',
    title: 'UPS\nHelpdesk',
    route: '/ups-helpdesk',
    icon: 'construct-outline',
  },
  {
    id: 'nadopod',
    title: 'Borang\nNADOPOD',
    route: '/borang-nadopod',
    icon: 'document-text-outline',
  },
  {
    id: 'survey',
    title: 'Soal Selidik\nPOLIMAS',
    route: '/soal-selidik',
    icon: 'clipboard-outline',
  },
  {
    id: 'contact',
    title: 'Hubungi\nKami',
    route: '/hubungi-kami',
    icon: 'call-outline',
  },
];

/* ================= SCREEN ================= */

export default function HomeScreen() {
  const { user } = useAuth();
  const [showHistory, setShowHistory] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [isLoadingComplaints, setIsLoadingComplaints] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (showHistory && user) {
      loadUserComplaints();
    }
  }, [showHistory, user]);

  const loadUserComplaints = async () => {
    if (!user) return;
    
    setIsLoadingComplaints(true);
    setLoadError(false);
    try {
    // Fetch both USTM and UPS complaints
    const ustmResponse = await fetch('https://6970497f78fec16a63fd4971.mockapi.io/complaints-ustm');
    const upsResponse = await fetch('https://6970497f78fec16a63fd4971.mockapi.io/complaints');

    if (!ustmResponse.ok || !upsResponse.ok) {
      throw new Error('Failed to load complaints');
    }

    const ustmComplaints = await ustmResponse.json();
    const upsComplaints = await upsResponse.json();
    
    // Add unique prefix to IDs to avoid conflicts
    const ustmWithPrefix = ustmComplaints.map((c: any) => ({
      ...c,
      uniqueId: `ustm-${c.id}`, // Create unique ID
      department: c.department || 'USTM',
    }));
    
    const upsWithPrefix = upsComplaints.map((c: any) => ({
      ...c,
      uniqueId: `ups-${c.id}`, // Create unique ID
      department: c.department || 'UPS',
    }));
    
    // Combine both
    const allComplaints = [...ustmWithPrefix, ...upsWithPrefix];
    
    // Filter by user email
    const userComplaints = allComplaints.filter(
      (c: any) => c.email.toLowerCase() === user.email.toLowerCase()
    );
      
      // Sort by date (newest first)
      userComplaints.sort((a: any, b: any) => 
        new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime()
      );
      
      setComplaints(userComplaints);
    } catch (error) {
      console.error('Error loading complaints:', error);
      setLoadError(true);
    } finally {
      setIsLoadingComplaints(false);
    }
  };

  const handleHelpdeskPress = (option: HelpdeskOption) => {
    router.push(option.route as any);
  };

  const handleHistoryPress = () => {
    setShowHistory(true);
  };

  const handleProfilePress = () => {
    router.push('/profile');
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'diterima':
        return '#22C55E';
      case 'dalam proses':
        return '#F59E0B';
      case 'selesai':
        return '#3B82F6';
      default:
        return '#6B7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'diterima':
        return 'checkmark-circle';
      case 'dalam proses':
        return 'time';
      case 'selesai':
        return 'checkmark-done-circle';
      default:
        return 'information-circle';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
          <View>
            <Text style={styles.greetingText}>Selamat Kembali,</Text>
            <Text style={styles.userNameText}>
              {user?.name || 'Pengguna POLIMAS'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={handleHistoryPress}
            >
              <Ionicons
                name="time-outline"
                size={22}
                color={TEXT_COLOR}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.profilePlaceholder}
              onPress={handleProfilePress}
            >
              <Ionicons name="person-outline" size={22} color={TEXT_COLOR} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Content */}
        <ScrollView
          style={{ flex: 1, paddingHorizontal: 24 }}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
        >
          <Text style={styles.helpdeskTitle}>Pilih Helpdesk</Text>

          <View style={styles.helpdeskGrid}>
            {HELP_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.helpdeskCard}
                activeOpacity={0.9}
                onPress={() => handleHelpdeskPress(option)}
              >
                <View style={styles.helpdeskCardInner}>
                  <View style={styles.helpdeskIconBubble}>
                    <Ionicons
                      name={option.icon}
                      size={24}
                      color={PRIMARY}
                    />
                  </View>

                  <Text style={styles.helpdeskCardTitle}>
                    {option.title}
                  </Text>

                  <View style={styles.helpdeskArrowButton}>
                    <Ionicons
                      name="arrow-forward"
                      size={18}
                      color="#fff"
                    />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Complaint History Modal */}
      <Modal
        visible={showHistory}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowHistory(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sejarah Aduan</Text>
              <TouchableOpacity
                onPress={() => setShowHistory(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={TEXT_COLOR} />
              </TouchableOpacity>
            </View>

            {/* Complaints List */}
            <ScrollView style={styles.complaintsList}>
              {isLoadingComplaints ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="large" color={PRIMARY} />
                  <Text style={styles.loadingText}>Memuatkan aduan...</Text>
                </View>
              ) : loadError ? (
                <View style={styles.emptyState}>
                  <Ionicons name="alert-circle-outline" size={48} color="#EF4444" />
                  <Text style={styles.emptyStateText}>Gagal Memuatkan Aduan</Text>
                  <Text style={styles.emptyStateSubtext}>
                    Sila semak sambungan internet anda dan cuba lagi
                  </Text>
                </View>
              ) : complaints.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="document-text-outline" size={48} color="#9CA3AF" />
                  <Text style={styles.emptyStateText}>Tiada Sejarah Aduan</Text>
                  <Text style={styles.emptyStateSubtext}>
                    Aduan yang anda hantar akan dipaparkan di sini
                  </Text>
                </View>
              ) : (
                complaints.map((complaint) => (
                  <View 
                    key={complaint.uniqueId} // Use the unique ID
                    style={styles.complaintItem}
                  >
                    <View style={styles.complaintHeader}>
                      <View style={styles.complaintHeaderLeft}>
                        <View style={styles.ticketRow}>
                          <Text style={styles.complaintTicket}>
                            #{complaint.ticketNumber}
                          </Text>
                          {/* Department Badge */}
                          <View style={[
                            styles.departmentBadge,
                            { backgroundColor: complaint.department === 'USTM' ? '#FDE9DF' : '#DBEAFE' }
                          ]}>
                            <Text style={[
                              styles.departmentText,
                              { color: complaint.department === 'USTM' ? PRIMARY : '#2563EB' }
                            ]}>
                              {complaint.department}
                            </Text>
                          </View>
                        </View>
                        <View
                          style={[
                            styles.statusBadge,
                            { backgroundColor: getStatusColor(complaint.status) + '20' },
                          ]}
                        >
                          <Ionicons
                            name={getStatusIcon(complaint.status)}
                            size={14}
                            color={getStatusColor(complaint.status)}
                          />
                          <Text
                            style={[
                              styles.statusText,
                              { color: getStatusColor(complaint.status) },
                            ]}
                          >
                            {complaint.status}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.complaintDate}>
                        {formatDate(complaint.dateSubmitted)}
                      </Text>
                    </View>

                    <View style={styles.complaintBody}>
                      <View style={styles.complaintRow}>
                        <Ionicons name="folder-outline" size={16} color={MUTED} />
                        <Text style={styles.complaintCategory}>
                          {complaint.category}
                          {complaint.subcategory && complaint.subcategory !== '-' 
                            ? ` - ${complaint.subcategory}` 
                            : ''}
                        </Text>
                      </View>

                      <View style={styles.complaintRow}>
                        <Ionicons name="document-text-outline" size={16} color={MUTED} />
                        <Text style={styles.complaintDescription} numberOfLines={2}>
                          {complaint.description}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const MUTED = '#6B7280';

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: BACKGROUND },
  container: { flex: 1, backgroundColor: BACKGROUND },

  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  greetingText: { fontSize: 14, color: '#F8F9FA' },
  userNameText: { fontSize: 24, fontWeight: '800', color: '#F8F9FA' },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  profilePlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  helpdeskTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 16,
    color: TEXT_COLOR,
  },

  helpdeskGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  helpdeskCard: {
    width: '48%',
    marginBottom: 14,
    borderRadius: 24,
    backgroundColor: '#fff',
    elevation: 3,
  },

  helpdeskCardInner: {
    padding: 18,
    alignItems: 'center',
  },

  helpdeskIconBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  helpdeskCardTitle: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
    color: TEXT_COLOR,
  },

  helpdeskArrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },

  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingBottom: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: TEXT_COLOR,
  },

  closeButton: {
    padding: 4,
  },

  complaintsList: {
    maxHeight: 500,
  },

  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: MUTED,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  emptyStateText: {
    marginTop: 12,
    fontSize: 16,
    color: '#9CA3AF',
    fontWeight: '600',
  },

  emptyStateSubtext: {
    marginTop: 4,
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },

  complaintItem: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },

  complaintHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  complaintHeaderLeft: {
    flex: 1,
  },

  complaintTicket: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 6,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  statusText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },

  complaintDate: {
    fontSize: 12,
    color: MUTED,
  },

  complaintBody: {
    gap: 8,
  },

  complaintRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },

  complaintCategory: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_COLOR,
    flex: 1,
  },

  complaintDescription: {
    fontSize: 13,
    color: MUTED,
    flex: 1,
    lineHeight: 18,
  },

  ticketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  
  departmentBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  
  departmentText: {
    fontSize: 10,
    fontWeight: '700',
  },
});