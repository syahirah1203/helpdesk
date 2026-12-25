import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { useAuth } from '@/context/AuthContext';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#D36B34';
const TEXT_COLOR = '#1F2937';
const MUTED = '#6B7280';

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth(); // ADD updateUser here
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const handleSave = async () => {
    if (!name || !phone) {
      Alert.alert('Ralat', 'Sila lengkapkan semua ruangan');
      return;
    }

    const success = await updateUser(name, phone); // USE THE NEW FUNCTION

    if (success) {
      Alert.alert('Berjaya', 'Maklumat anda telah dikemaskini', [
        {
          text: 'OK',
          onPress: () => {
            setIsEditing(false);
          },
        },
      ]);
    } else {
      Alert.alert('Ralat', 'Gagal mengemaskini maklumat');
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Log Keluar',
      'Adakah anda pasti mahu log keluar?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Log Keluar',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login');
          },
        },
      ]
    );
  };

  const handleChangePassword = () => {
    Alert.alert(
      'Tukar Kata Laluan',
      'Fungsi ini akan tersedia tidak lama lagi.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
        <View style={{ width: 40 }} />
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={PRIMARY} />
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Profile Information Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Maklumat Peribadi</Text>
            {!isEditing && (
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Text style={styles.editButton}>Edit</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={20} color={MUTED} />
            {isEditing ? (
              <TextInput
                mode="outlined"
                value={name}
                onChangeText={setName}
                placeholder="Nama Penuh"
                style={styles.editInput}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />
            ) : (
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>Nama Penuh</Text>
                <Text style={styles.infoValue}>{user?.name}</Text>
              </View>
            )}
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="mail-outline" size={20} color={MUTED} />
            <View style={styles.infoTextContainer}>
              <Text style={styles.infoLabel}>E-mel</Text>
              <Text style={styles.infoValue}>{user?.email}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={20} color={MUTED} />
            {isEditing ? (
              <TextInput
                mode="outlined"
                value={phone}
                onChangeText={setPhone}
                placeholder="No. Telefon"
                keyboardType="phone-pad"
                style={styles.editInput}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />
            ) : (
              <View style={styles.infoTextContainer}>
                <Text style={styles.infoLabel}>No. Telefon</Text>
                <Text style={styles.infoValue}>{user?.phone}</Text>
              </View>
            )}
          </View>

          {isEditing && (
            <View style={styles.editActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setIsEditing(false);
                  setName(user?.name || '');
                  setPhone(user?.phone || '');
                }}
              >
                <Text style={styles.cancelButtonText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSave}
              >
                <Text style={styles.saveButtonText}>Simpan</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Account Actions */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Akaun</Text>

          <TouchableOpacity
            style={styles.actionItem}
            onPress={handleChangePassword}
          >
            <View style={styles.actionLeft}>
              <Ionicons name="lock-closed-outline" size={22} color={PRIMARY} />
              <Text style={styles.actionText}>Tukar Kata Laluan</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={MUTED} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionItem, styles.logoutItem]}
            onPress={handleLogout}
          >
            <View style={styles.actionLeft}>
              <Ionicons name="log-out-outline" size={22} color="#EF4444" />
              <Text style={[styles.actionText, styles.logoutText]}>Log Keluar</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>Sistem Helpdesk POLIMAS</Text>
          <Text style={styles.appVersion}>Versi 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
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
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FDE9DF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: MUTED,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 16,
  },
  editButton: {
    fontSize: 14,
    color: PRIMARY,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: MUTED,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    color: TEXT_COLOR,
    fontWeight: '500',
  },
  editInput: {
    flex: 1,
    backgroundColor: '#fff',
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: MUTED,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: MUTED,
    fontSize: 14,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: PRIMARY,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  logoutItem: {
    borderBottomWidth: 0,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '500',
    color: TEXT_COLOR,
  },
  logoutText: {
    color: '#EF4444',
  },
  appInfo: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  appInfoText: {
    fontSize: 13,
    color: MUTED,
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 12,
    color: MUTED,
  },
});