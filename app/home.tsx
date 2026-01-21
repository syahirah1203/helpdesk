import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

/* ================= TYPES ================= */

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'submission' | 'update';
  date: string;
  read: boolean;
  complaintId?: string;
}

interface HelpdeskOption {
  id: string;
  title: string;
  route: string;
  icon: keyof typeof Ionicons.glyphMap;
}

/* ================= CONSTANTS ================= */

const PRIMARY = '#D36B34';
const BACKGROUND = '#F8F9FA';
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

const SAMPLE_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    title: 'Aduan Diterima',
    message: 'Aduan anda #ADU2026001 telah diterima dan sedang diproses',
    type: 'submission',
    date: '2 jam yang lalu',
    read: false,
  },
  {
    id: '2',
    title: 'Status Dikemaskini',
    message: 'Aduan #ADU2026002 - Kerosakan Lampu telah selesai diperbaiki',
    type: 'update',
    date: '5 jam yang lalu',
    read: false,
    complaintId: 'ADU2026002',
  },
  {
    id: '3',
    title: 'Aduan Dalam Proses',
    message: 'Aduan #ADU2025998 sedang dalam proses pembaikan',
    type: 'update',
    date: '1 hari yang lalu',
    read: true,
    complaintId: 'ADU2025998',
  },
  {
    id: '4',
    title: 'Aduan Diterima',
    message: 'Aduan anda #ADU2025995 telah diterima',
    type: 'submission',
    date: '2 hari yang lalu',
    read: true,
  },
];

/* ================= SCREEN ================= */

export default function HomeScreen() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(SAMPLE_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleHelpdeskPress = (option: HelpdeskOption) => {
    router.push(option.route as any);
  };

  const handleNotificationPress = () => {
    setShowNotifications(true);
  };

  const handleProfilePress = () => {
    router.push('/profile');
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const handleNotificationItemPress = (notification: Notification) => {
    markAsRead(notification.id);
    setShowNotifications(false);
    
    // Navigate to complaint details if available
    if (notification.complaintId) {
      // router.push(`/complaint-details/${notification.complaintId}`);
      console.log('Navigate to complaint:', notification.complaintId);
    }
  };

  const getNotificationIcon = (type: 'submission' | 'update') => {
    return type === 'submission' ? 'checkmark-circle' : 'information-circle';
  };

  const getNotificationColor = (type: 'submission' | 'update') => {
    return type === 'submission' ? '#22C55E' : '#3B82F6';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greetingText}>Selamat Kembali,</Text>
              <Text style={styles.userNameText}>Pengguna POLIMAS</Text>
            </View>

            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity 
                style={styles.iconButton}
                onPress={handleNotificationPress}
              >
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color={TEXT_COLOR}
                />
                {unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationBadgeText}>
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.profilePlaceholder}
                onPress={handleProfilePress}
              >
                <Ionicons
                  name="person-outline"
                  size={22}
                  color={TEXT_COLOR}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content */}
          <ScrollView
            style={{ flex: 1, paddingHorizontal: 24 }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {/* Helpdesk */}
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
        </View>
      </KeyboardAvoidingView>

      {/* Notifications Modal */}
      <Modal
        visible={showNotifications}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowNotifications(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Notifikasi</Text>
              <View style={styles.modalHeaderRight}>
                {unreadCount > 0 && (
                  <TouchableOpacity onPress={markAllAsRead}>
                    <Text style={styles.markAllReadText}>Tandai semua dibaca</Text>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  onPress={() => setShowNotifications(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color={TEXT_COLOR} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Notifications List */}
            <ScrollView style={styles.notificationsList}>
              {notifications.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="notifications-off-outline" size={48} color="#9CA3AF" />
                  <Text style={styles.emptyStateText}>Tiada notifikasi</Text>
                </View>
              ) : (
                notifications.map((notification) => (
                  <TouchableOpacity
                    key={notification.id}
                    style={[
                      styles.notificationItem,
                      !notification.read && styles.notificationItemUnread,
                    ]}
                    onPress={() => handleNotificationItemPress(notification)}
                    activeOpacity={0.7}
                  >
                    <View style={[
                      styles.notificationIconContainer,
                      { backgroundColor: getNotificationColor(notification.type) + '20' }
                    ]}>
                      <Ionicons
                        name={getNotificationIcon(notification.type)}
                        size={24}
                        color={getNotificationColor(notification.type)}
                      />
                    </View>

                    <View style={styles.notificationContent}>
                      <View style={styles.notificationHeader}>
                        <Text style={styles.notificationTitle}>
                          {notification.title}
                        </Text>
                        {!notification.read && (
                          <View style={styles.unreadDot} />
                        )}
                      </View>
                      <Text style={styles.notificationMessage}>
                        {notification.message}
                      </Text>
                      <Text style={styles.notificationDate}>
                        {notification.date}
                      </Text>
                    </View>
                  </TouchableOpacity>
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

  greetingText: { fontSize: 14, color: '#6B7280' },
  userNameText: { fontSize: 24, fontWeight: '800', color: TEXT_COLOR },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 15,
    height: 15,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },

  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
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

  modalHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  markAllReadText: {
    fontSize: 13,
    color: PRIMARY,
    fontWeight: '600',
    marginRight: 12,
  },

  closeButton: {
    padding: 4,
  },

  notificationsList: {
    maxHeight: 500,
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

  notificationItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },

  notificationItemUnread: {
    backgroundColor: '#FFF7ED',
  },

  notificationIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  notificationContent: {
    flex: 1,
  },

  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },

  notificationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT_COLOR,
    flex: 1,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: PRIMARY,
    marginLeft: 8,
  },

  notificationMessage: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 4,
  },

  notificationDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
});