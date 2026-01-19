import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    Linking,
    Modal,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { Switch, Text, TextInput } from 'react-native-paper';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

export default function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  
  const [userInfo, setUserInfo] = useState({
    name: 'Ahmad Bin Abdullah',
    email: 'ahmad@polimas.edu.my',
    phone: '012-345 6789',
    staffId: 'POL2024001',
    department: 'USTM',
    role: 'Kakitangan',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleSaveProfile = () => {
    Alert.alert(
      'Berjaya',
      'Maklumat profil telah dikemaskini',
      [{ text: 'OK', onPress: () => setIsEditing(false) }]
    );
  };

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Alert.alert('Ralat', 'Kata laluan baru tidak sepadan');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      Alert.alert('Ralat', 'Kata laluan mestilah sekurang-kurangnya 6 aksara');
      return;
    }

    Alert.alert(
      'Berjaya',
      'Kata laluan telah dikemaskini',
      [
        {
          text: 'OK',
          onPress: () => {
            setShowChangePassword(false);
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
          },
        },
      ]
    );
  };

  const handleAboutApp = () => {
    Alert.alert(
      'POLIMAS Helpdesk',
      'Versi 1.0.0\n\n© 2026 Politeknik Sultan Abdul Halim Muadzam Shah\n\nAplikasi helpdesk untuk kemudahan pengurusan aduan dan perkhidmatan.',
      [{ text: 'OK' }]
    );
  };

  const handlePrivacyPolicy = () => {
    Alert.alert(
      'Dasar Privasi',
      'Politeknik Sultan Abdul Halim Muadzam Shah menghormati privasi pengguna. Maklumat peribadi anda hanya akan digunakan untuk tujuan pengurusan aduan dan perkhidmatan helpdesk.\n\nData anda tidak akan dikongsi dengan pihak ketiga tanpa kebenaran anda.',
      [{ text: 'Faham' }]
    );
  };

  const handleTermsConditions = () => {
    Alert.alert(
      'Terma & Syarat',
      'Dengan menggunakan aplikasi ini, anda bersetuju untuk:\n\n1. Memberikan maklumat yang tepat dan benar\n2. Menggunakan perkhidmatan dengan bertanggungjawab\n3. Mematuhi polisi dan peraturan POLIMAS\n\nKami berhak untuk menolak atau membatalkan aduan yang tidak sesuai.',
      [{ text: 'Setuju' }]
    );
  };

  const handleContactSupport = () => {
    Alert.alert(
      'Hubungi Sokongan',
      'Pilih kaedah untuk menghubungi pasukan sokongan:',
      [
        {
          text: 'Telefon',
          onPress: () => Linking.openURL('tel:+60123456789'),
        },
        {
          text: 'E-mel',
          onPress: () => Linking.openURL('mailto:helpdesk@polimas.edu.my'),
        },
        { text: 'Batal', style: 'cancel' },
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
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Ionicons
            name={isEditing ? 'close' : 'create-outline'}
            size={20}
            color="#fff"
          />
        </TouchableOpacity>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={48} color={PRIMARY} />
            </View>
          </View>

          {isEditing ? (
            <View style={styles.editForm}>
              <Text style={styles.inputLabel}>Nama</Text>
              <TextInput
                mode="outlined"
                value={userInfo.name}
                onChangeText={(text) =>
                  setUserInfo({ ...userInfo, name: text })
                }
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <Text style={styles.inputLabel}>E-mel</Text>
              <TextInput
                mode="outlined"
                value={userInfo.email}
                onChangeText={(text) =>
                  setUserInfo({ ...userInfo, email: text })
                }
                keyboardType="email-address"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <Text style={styles.inputLabel}>No. Telefon</Text>
              <TextInput
                mode="outlined"
                value={userInfo.phone}
                onChangeText={(text) =>
                  setUserInfo({ ...userInfo, phone: text })
                }
                keyboardType="phone-pad"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>Simpan Perubahan</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{userInfo.name}</Text>
              <Text style={styles.profileEmail}>{userInfo.email}</Text>
              
              <View style={styles.profileDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="call-outline" size={16} color={MUTED} />
                  <Text style={styles.detailText}>{userInfo.phone}</Text>
                </View>
                
                <View style={styles.detailItem}>
                  <Ionicons name="card-outline" size={16} color={MUTED} />
                  <Text style={styles.detailText}>{userInfo.staffId}</Text>
                </View>
                
                <View style={styles.detailItem}>
                  <Ionicons name="business-outline" size={16} color={MUTED} />
                  <Text style={styles.detailText}>{userInfo.department}</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Account Section */}
        <Text style={styles.sectionTitle}>Akaun</Text>
        <View style={styles.menuSection}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => setShowChangePassword(true)}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="lock-closed-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Tukar Kata Laluan</Text>
              <Text style={styles.menuSubtitle}>Keselamatan akaun anda</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <Text style={styles.sectionTitle}>Notifikasi</Text>
        <View style={styles.menuSection}>
          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="notifications-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Notifikasi Push</Text>
              <Text style={styles.menuSubtitle}>Terima notifikasi pada peranti</Text>
            </View>

            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              color={PRIMARY}
            />
          </View>

          <View style={styles.menuItem}>
            <View style={styles.menuIconContainer}>
              <Ionicons name="mail-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Notifikasi E-mel</Text>
              <Text style={styles.menuSubtitle}>Terima kemaskini melalui e-mel</Text>
            </View>

            <Switch
              value={emailNotifications}
              onValueChange={setEmailNotifications}
              color={PRIMARY}
            />
          </View>
        </View>

        {/* Help Section */}
        <Text style={styles.sectionTitle}>Bantuan & Sokongan</Text>
        <View style={styles.menuSection}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleContactSupport}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="headset-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Hubungi Sokongan</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleAboutApp}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="information-circle-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Tentang Aplikasi</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={handlePrivacyPolicy}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="shield-checkmark-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Dasar Privasi</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleTermsConditions}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="document-outline" size={22} color={PRIMARY} />
            </View>
            
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Terma & Syarat</Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <Text style={styles.versionText}>Versi 1.0.0</Text>
      </ScrollView>

      {/* Change Password Modal */}
      <Modal
        visible={showChangePassword}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowChangePassword(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Tukar Kata Laluan</Text>
              <TouchableOpacity
                onPress={() => setShowChangePassword(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color={TEXT_COLOR} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.inputLabel}>Kata Laluan Semasa</Text>
              <TextInput
                mode="outlined"
                value={passwordData.currentPassword}
                onChangeText={(text) =>
                  setPasswordData({ ...passwordData, currentPassword: text })
                }
                secureTextEntry
                placeholder="Masukkan kata laluan semasa"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <Text style={styles.inputLabel}>Kata Laluan Baru</Text>
              <TextInput
                mode="outlined"
                value={passwordData.newPassword}
                onChangeText={(text) =>
                  setPasswordData({ ...passwordData, newPassword: text })
                }
                secureTextEntry
                placeholder="Masukkan kata laluan baru"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <Text style={styles.inputLabel}>Sahkan Kata Laluan Baru</Text>
              <TextInput
                mode="outlined"
                value={passwordData.confirmPassword}
                onChangeText={(text) =>
                  setPasswordData({ ...passwordData, confirmPassword: text })
                }
                secureTextEntry
                placeholder="Masukkan semula kata laluan baru"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <View style={styles.passwordHint}>
                <Ionicons name="information-circle-outline" size={16} color={MUTED} />
                <Text style={styles.passwordHintText}>
                  Kata laluan mestilah sekurang-kurangnya 6 aksara
                </Text>
              </View>

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleChangePassword}
              >
                <Text style={styles.saveButtonText}>Tukar Kata Laluan</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  editButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 24,
    marginTop: 24,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    width: '100%',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: MUTED,
    marginBottom: 20,
  },
  profileDetails: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailText: {
    fontSize: 14,
    color: TEXT_COLOR,
    marginLeft: 12,
    fontWeight: '500',
  },
  editForm: {
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: PRIMARY,
    borderRadius: 20,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginHorizontal: 24,
    marginTop: 32,
    marginBottom: 12,
  },
  menuSection: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 24,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_COLOR,
  },
  menuSubtitle: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
  },
  versionText: {
    textAlign: 'center',
    fontSize: 12,
    color: MUTED,
    marginTop: 24,
  },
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
  modalBody: {
    padding: 20,
  },
  passwordHint: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  passwordHintText: {
    fontSize: 13,
    color: MUTED,
    marginLeft: 8,
    flex: 1,
  },
});