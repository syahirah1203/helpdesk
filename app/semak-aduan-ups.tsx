import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, BackHandler } from 'react-native';
import { Text, TextInput } from 'react-native-paper';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/config/api';
import { Alert } from '@/components/AppAlert';

const PRIMARY = '#2563EB';
const MUTED = '#6B7280';
const BACKGROUND = '#F8F9FA';
const TEXT_COLOR = '#1F2937';
const API_URL = 'https://6970497f78fec16a63fd4971.mockapi.io/complaints';

export default function SemakAduanScreen() {
  const { user } = useAuth();
  const params = useLocalSearchParams();
  
  const [email, setEmail] = useState(user?.email || '');
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Auto-search if user is logged in
  useEffect(() => {
    if (user && !hasSearched) {
      handleSearch();
    }
  }, [user]);

const handleSearch = async () => {
  if (!email) {
    Alert.alert('Ralat', 'Sila masukkan alamat e-mel');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Alert.alert('Ralat', 'Sila masukkan alamat e-mel yang sah');
    return;
  }

  setLoading(true);
  setHasSearched(true);

  try {
    // Use the API method for UPS complaints
    const userComplaints = await api.getUPSComplaintsByEmail(email);
    
    // Sort by date (newest first)
    userComplaints.sort((a: any, b: any) => 
      new Date(b.dateSubmitted).getTime() - new Date(a.dateSubmitted).getTime()
    );
    
    setLoading(false);
    setComplaints(userComplaints);
    
    if (userComplaints.length === 0) {
      Alert.alert(
        'Tidak Dijumpai',
        `Tiada aduan UPS ditemui untuk e-mel: ${email}\n\nSila pastikan e-mel adalah tepat.`
      );
    }
  } catch (error) {
    setLoading(false);
    console.error('Search error:', error);
    Alert.alert('Ralat', 'Gagal menyemak aduan. Sila cuba lagi.');
  }
};

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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

  const showComplaintDetails = (complaint: any) => {
    const showSubcategory = complaint.subcategory && complaint.subcategory !== '-';
    
    Alert.alert(
      'Maklumat Aduan',
      `Nombor Tiket: ${complaint.ticketNumber}\n\n` +
      `Nama: ${complaint.name}\n` +
      `E-mel: ${complaint.email}\n` +
      `Telefon: ${complaint.phone}\n\n` +
      `Kategori: ${complaint.category}\n` +
      (showSubcategory ? `Jenis Kerosakan: ${complaint.subcategory}\n` : '') +
      `Unit: ${complaint.unit}\n` +
      `Lokasi: ${complaint.location || '-'}\n\n` +
      `Keterangan: ${complaint.description}\n\n` +
      `Status: ${complaint.status}\n\n` +
      `Tarikh Hantar: ${formatDate(complaint.dateSubmitted)}\n` +
      `Kemaskini Terakhir: ${formatDate(complaint.lastUpdate)}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
          <LinearGradient colors={[PRIMARY, '#3B82F6']} style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
    
            <Text style={styles.headerTitle}>Semak Status Aduan</Text>
    
            <View style={{ width: 40 }} />
          </LinearGradient>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.formCard}>
          {/* Email Field */}
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>E-mel *</Text>
            <TextInput
              mode="outlined"
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan alamat e-mel"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              outlineColor="#E5E7EB"
              activeOutlineColor={PRIMARY}
              editable={!user} // Disable if user is logged in
            />
            {user && (
              <Text style={styles.helperText}>
                Menunjukkan aduan untuk akaun anda
              </Text>
            )}
          </View>

          {/* Action Button */}
          <TouchableOpacity
            style={styles.checkButton}
            onPress={handleSearch}
            disabled={loading}
            activeOpacity={0.9}
          >
            <Ionicons name="search-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.checkButtonText}>
              {loading ? 'Mencari...' : 'Cari Aduan'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Results */}
        {hasSearched && !loading && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              {complaints.length} Aduan Dijumpai
            </Text>

            {complaints.map((complaint) => (
              <TouchableOpacity
                key={complaint.id}
                style={styles.complaintCard}
                onPress={() => showComplaintDetails(complaint)}
                activeOpacity={0.7}
              >
                <View style={styles.complaintHeader}>
                  <View>
                    <Text style={styles.ticketNumber}>#{complaint.ticketNumber}</Text>
                    <Text style={styles.category}>{complaint.category}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { backgroundColor: getStatusColor(complaint.status) + '20' },
                    ]}
                  >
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

                <Text style={styles.description} numberOfLines={2}>
                  {complaint.description}
                </Text>

                <View style={styles.complaintFooter}>
                  <Text style={styles.date}>{formatDate(complaint.dateSubmitted)}</Text>
                  <Ionicons name="chevron-forward" size={20} color={MUTED} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <Ionicons name="information-circle" size={24} color={PRIMARY} />
            <Text style={styles.infoTitle}>Maklumat Berguna</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="checkmark-circle-outline" size={16} color="#22C55E" />
            <Text style={styles.infoText}>
              Nombor tiket dihantar ke e-mel anda selepas aduan dibuat
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color="#F59E0B" />
            <Text style={styles.infoText}>
              Status aduan akan dikemaskini secara berkala
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="mail-outline" size={16} color="#3B82F6" />
            <Text style={styles.infoText}>
              Anda akan menerima notifikasi e-mel untuk setiap kemaskini
            </Text>
          </View>
          <Text style={styles.helperText}>
            Nota: E-mel belum tersedia dalam versi demo ini kerana sistem belum mempunyai backend.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BACKGROUND,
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
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  formCard: {
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 4,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 6,
    fontStyle: 'italic',
  },
  checkButton: {
    flexDirection: 'row',
    backgroundColor: PRIMARY,
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: PRIMARY,
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 6,
  },
  checkButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  resultsContainer: {
    marginTop: 24,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 16,
  },
  complaintCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  complaintHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  ticketNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 4,
  },
  category: {
    fontSize: 13,
    color: MUTED,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  complaintFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  date: {
    fontSize: 12,
    color: MUTED,
  },
  infoCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FCD34D',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginLeft: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
  statusGuide: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginTop: 20,
  },
  statusGuideTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT_COLOR,
    marginBottom: 16,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    marginRight: 12,
  },
  statusContent: {
    flex: 1,
  },
  statusName: {
    fontSize: 15,
    fontWeight: '600',
    color: TEXT_COLOR,
    marginBottom: 2,
  },
  statusDesc: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
});