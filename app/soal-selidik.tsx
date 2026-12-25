import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { router } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  IconButton,
  Menu,
  Paragraph,
  RadioButton,
  Surface,
  Text,
  TextInput,
  Title
} from 'react-native-paper';
import { Alert } from '@/components/AppAlert';


export default function SoalSelidikApp() {
  const [currentPage, setCurrentPage] = useState('menu');
  const [selectedSurvey, setSelectedSurvey] = useState('');
  const [kadPengenalan, setKadPengenalan] = useState('');
  const [nama, setNama] = useState('');
  const [jabatan, setJabatan] = useState('');
  
  // USTM responses
  const [responses, setResponses] = useState({
    q1: '', q2: '', q3: '', q4: '', q5: '',
    q6: '', q7: '', q8: '', q9: '', q10: '',
    comments: ''
  });

  // UIDM responses
  const [uidmResponses, setUidmResponses] = useState({
    program: '',
    tarikh: '',
    jabatanUnit: '',
    tarafJawatan: '',
    // Perkhidmatan Khidmat Pelanggan
    kemahiran: '',
    layanan: '',
    bersedia: '',
    maklumat: '',
    penerangan: '',
    // Perkhidmatan Pinjaman Peralatan
    tempohProses: '',
    peralatanSesuai: '',
    perkhidmatanDipohon: '',
    tempohPemasangan: '',
    fotografi: '',
    cadangan: ''
  });

  // LIBRARY responses
  const [libraryResponses, setLibraryResponses] = useState({
    jabatanUnit: '',
    tarikh: '',
    kategori: '',
    // Penilaian
    koleksiBuku: '',
    koleksiSoalan: '',
    koleksiMembantu: '',
    prosesPinjaman: '',
    layananPetugas: '',
    stafMembantu: '',
    peralatanKomputer: '',
    penepahanBilik: '',
    sistemWebOpac: '',
    penyusunanBuku: '',
    persekitaran: '',
    cadangan: ''
  });

  // Dropdown states
  const [showProgramDropdown, setShowProgramDropdown] = useState(false);
  const [showJabatanDropdown, setShowJabatanDropdown] = useState(false);
  const [showLibraryJabatanDropdown, setShowLibraryJabatanDropdown] = useState(false);

  const programs = [
    'Majlis Konvokesyen',
    'Hari Anugerah Kecemerlangan',
    'Majlis Pelancaran',
    'Persidangan/Seminar',
    'Mesyuarat',
    'Lain-lain'
  ];

  const jabatanList = [
    'JABATAN KEJURUTERAAN AWAM',
    'JABATAN KEJURUTERAAN MEKANIKAL', 
    'JABATAN KEJURUTERAAN ELEKTRIK',
    'JABATAN PERDAGANGAN',
    'JABATAN TEKNOLOGI MAKLUMAT DAN KOMUNIKASI',
    'JABATAN MATEMATIK, SAINS DAN KOMPUTER',
    'JABATAN PENGAJIAN AM',
    'UNIT PENTADBIRAN/KEWANGAN',
    'UNIT PENGURUSAN KUALITI',
    'UNIT LATIHAN DAN PENDIDIKAN LANJUTAN',
    'UNIT PEPERIKSAAN',
    'UNIT PERHUBUNGAN DAN LATIHAN INDUSTRI',
    'UNIT INSTRUKTIONAL DAN MULTIMEDIA',
    'UNIT PSIKOLOGI DAN KERJAYA',
    'UNIT PEMBANGUNAN DAN PENYELENGGARAAN',
    'UNIT ASRAMA',
    'UNIT PERPUSTAKAAN',
    'UNIT CISEC',
    'UNIT KUPIP',
    'UNIT SISTEM DAN TEKNOLOGI MAKLUMAT'
  ];

  const handleSurveySelect = (survey: string) => {
    setSelectedSurvey(survey);
    // USTM requires identification, UIDM and LIBRARY go directly to survey
    if (survey === 'USTM') {
      setCurrentPage('identification');
    } else {
      setCurrentPage('survey');
    }
  };

  const handleBack = () => {
    if (currentPage === 'survey') {
      if (selectedSurvey === 'USTM') {
        setCurrentPage('identification');
      } else {
        setCurrentPage('menu');
      }
    } 
    else if (currentPage === 'identification') {
      setCurrentPage('menu');
    }
    else {
      router.back();
    }
  };

  const handleStartSurvey = () => {
    if (kadPengenalan.length === 12) {
      setCurrentPage('survey');
      setNama('ANUAR BIN ZAIN');
      setJabatan('JABATAN KOMPUTER');
    }
  };

  const handleResponseChange = (question: string, value: string) => {
    setResponses({ ...responses, [question]: value });
  };

  const handleUidmResponseChange = (question: string, value: string) => {
    setUidmResponses({ ...uidmResponses, [question]: value });
  };

  const handleLibraryResponseChange = (question: string, value: string) => {
    setLibraryResponses({ ...libraryResponses, [question]: value });
  };

  const handleSubmit = () => {
    Alert.alert('Terima Kasih', 'Soal selidik anda telah dihantar.', [
      { text: 'OK', onPress: () => {
        setCurrentPage('menu');
        setKadPengenalan('');
        setResponses({ q1: '', q2: '', q3: '', q4: '', q5: '', q6: '', q7: '', q8: '', q9: '', q10: '', comments: '' });
        setUidmResponses({
          program: '', tarikh: '', jabatanUnit: '', tarafJawatan: '',
          kemahiran: '', layanan: '', bersedia: '', maklumat: '', penerangan: '',
          tempohProses: '', peralatanSesuai: '', perkhidmatanDipohon: '', tempohPemasangan: '', fotografi: '', cadangan: ''
        });
        setLibraryResponses({
          jabatanUnit: '', tarikh: '', kategori: '',
          koleksiBuku: '', koleksiSoalan: '', koleksiMembantu: '', prosesPinjaman: '', layananPetugas: '',
          stafMembantu: '', peralatanKomputer: '', penepahanBilik: '', sistemWebOpac: '', penyusunanBuku: '',
          persekitaran: '', cadangan: ''
        });
      }}
    ]);
  };

  const ScaleButton = ({ value, selected, onPress }: { value: number, selected: boolean, onPress: () => void }) => (
    <Button
      mode={selected ? "contained" : "outlined"}
      onPress={onPress}
      style={[
        styles.scaleButton,
        selected && styles.scaleButtonSelected
      ]}
      contentStyle={styles.scaleButtonContent}
      labelStyle={styles.scaleButtonLabel}
    >
      {value}
    </Button>
  );

  const QuestionRow = ({ question, questionKey, responses: questionResponses, onChange }: { 
    question: string, 
    questionKey: string,
    responses: any,
    onChange: (key: string, value: string) => void
  }) => (
    <View style={styles.questionRow}>
      <Text style={styles.questionText}>{question}</Text>
      <View style={styles.scaleContainer}>
        {[1, 2, 3, 4, 5].map((value) => (
          <ScaleButton
            key={value}
            value={value}
            selected={questionResponses[questionKey] === value.toString()}
            onPress={() => onChange(questionKey, value.toString())}
          />
        ))}
      </View>
    </View>
  );

  if (currentPage === "menu") {
    return (
        <SafeAreaView style={styles.container}>
          <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
  
              <Text style={styles.headerTitle}>Soal Selidik</Text>
  
              <View style={{ width: 40 }} />
          </LinearGradient>
  
        {/* Page content */}
        <ScrollView style={styles.content}>
          <Card 
            style={[styles.surveyCard, styles.ustmCard]} 
            onPress={() => handleSurveySelect('USTM')}
          >
            <Card.Content style={styles.surveyCardContent}>
              <IconButton icon="monitor" size={32} iconColor="white" />
              <View style={styles.surveyTextContainer}>
                <Title style={styles.surveyTitle}>
                  Borang Soal Selidik USTM
                </Title>
              </View>
              <IconButton icon="chevron-right" size={32} iconColor="white" />
            </Card.Content>
          </Card>
  
          <Card style={styles.descCard}>
            <Card.Content>
              <Paragraph style={styles.descText}>
                Kemudahan dan perkhidmatan capaian Internet tanpa wayar (Wifi) dan makmal komputer di POLIMAS.
              </Paragraph>
            </Card.Content>
          </Card>
  
          <Card 
            style={[styles.surveyCard, styles.uidmCard]} 
            onPress={() => handleSurveySelect('UIDM')}
          >
            <Card.Content style={styles.surveyCardContent}>
              <IconButton icon="video" size={32} iconColor="white" />
              <View style={styles.surveyTextContainer}>
                <Title style={styles.surveyTitle}>
                  Borang Soal Selidik UIDM
                </Title>
              </View>
              <IconButton icon="chevron-right" size={32} iconColor="white" />
            </Card.Content>
          </Card>
  
          <Card style={styles.descCard}>
            <Card.Content>
              <Paragraph style={styles.descText}>
                Perkhidmatan khidmat pelanggan dan pinjaman peralatan multimedia
              </Paragraph>
            </Card.Content>
          </Card>
  
          <Card 
            style={[styles.surveyCard, styles.libraryCard]} 
            onPress={() => handleSurveySelect('LIBRARY')}
          >
            <Card.Content style={styles.surveyCardContent}>
              <IconButton icon="book-open-variant" size={32} iconColor="white" />
              <View style={styles.surveyTextContainer}>
                <Title style={styles.surveyTitle}>
                  Borang Soal Selidik LIBRARY
                </Title>
              </View>
              <IconButton icon="chevron-right" size={32} iconColor="white" />
            </Card.Content>
          </Card>
  
          <Card style={styles.descCard}>
            <Card.Content>
              <Paragraph style={styles.descText}>
                Memberi perkhidmatan pinjaman, pemulangan dan pembaharuan peralatan multimedia
              </Paragraph>
            </Card.Content>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }  

  if (currentPage === 'identification') {
    return (
      <SafeAreaView style={styles.container}>
          <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage('menu')}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
  
              <Text style={styles.headerTitle}>Soal Selidik</Text>
  
              <View style={{ width: 40 }} />
          </LinearGradient>
        
        <ScrollView style={styles.content}>
          <Card style={styles.identificationCard}>
            <Card.Content>
              <View style={styles.iconContainer}>
                <IconButton icon="card-account-details" size={64} iconColor={PRIMARY} style={{ backgroundColor: 'transparent' }} />
              </View>
              
              <Title style={styles.identificationTitle}>Maklumat Pengguna</Title>
              <Paragraph style={styles.identificationText}>
                Sila masukkan No. Kad Pengenalan anda untuk mula mengisi soal selidik.
              </Paragraph>
              
              <Text style={styles.inputLabel}>No. Kad Pengenalan *</Text>
              <TextInput
                mode="outlined"
                value={kadPengenalan}
                onChangeText={(text) => setKadPengenalan(text.replace(/\D/g, '').slice(0, 12))}
                placeholder="990101012345"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                maxLength={12}
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />
              <Text style={styles.helperText}>Masukkan 12 digit tanpa tanda -</Text>
              
              <Button 
                mode="contained" 
                onPress={handleStartSurvey}
                style={styles.startButton}
                buttonColor={PRIMARY}
                disabled={kadPengenalan.length !== 12}
              >
                Mula Soal Selidik
              </Button>
            </Card.Content>
          </Card>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (currentPage === 'survey' && selectedSurvey === 'LIBRARY') {
    return (
      <SafeAreaView style={styles.container}>
          <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage('menu')}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
  
              <Text style={styles.headerTitle}>Soal Selidik</Text>
  
              <View style={{ width: 40 }} />
          </LinearGradient>
        
        <ScrollView style={styles.content}>
          <Card style={styles.surveyIntroCard}>
            <Card.Content>
              <Title style={styles.surveyIntroTitle}>
                BORANG KAJI SELIDIK PERPUSTAKAAN
              </Title>
              <Paragraph style={styles.surveyIntroText}>
                Tujuan kaji selidik ini adalah untuk mengenalpasti tahap kepuasan pelanggan terhadap koleksi, 
                kemudahan dan perkhidmatan perpustakaan yang disediakan. Kejujuran tuan/puan dalam menjawab soal 
                selidik ini adalah penting bagi kami untuk meningkatkan lagi kualiti kemudahan dan perkhidmatan 
                perpustakaan di masa mendatang.
              </Paragraph>
            </Card.Content>
          </Card>

          <Card style={styles.formCard}>
            <Card.Content>
              {/* JABATAN DROPDOWN - UPDATED */}
              <Text style={styles.inputLabel}>JABATAN/UNIT *</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setShowLibraryJabatanDropdown(!showLibraryJabatanDropdown)}
              >
                <Text style={libraryResponses.jabatanUnit ? styles.dropdownText : styles.dropdownPlaceholder}>
                  {libraryResponses.jabatanUnit || 'SILA PILIH JABATAN'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#6B7280" />
              </TouchableOpacity>

              {showLibraryJabatanDropdown && (
                <ScrollView style={styles.dropdownMenu} nestedScrollEnabled={true}>
                  {jabatanList.map((jab) => (
                    <TouchableOpacity
                      key={jab}
                      style={styles.dropdownItem}
                      onPress={() => {
                        handleLibraryResponseChange('jabatanUnit', jab);
                        setShowLibraryJabatanDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{jab}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              <Text style={[styles.inputLabel, { marginTop: 16 }]}>Tarikh *</Text>
              <TextInput
                mode="outlined"
                value={libraryResponses.tarikh}
                onChangeText={(text) => handleLibraryResponseChange('tarikh', text)}
                placeholder="dd-mm-yyyy"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              <Text style={[styles.inputLabel, { marginTop: 16 }]}>KATEGORI *</Text>
              <RadioButton.Group
                onValueChange={(value) => handleLibraryResponseChange('kategori', value)}
                value={libraryResponses.kategori}
              >
                <View style={styles.radioRow}>
                  <View style={styles.radioItem}>
                    <RadioButton.Android value="pelajar" color={PRIMARY} />
                    <Text>PELAJAR</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton.Android value="staf" color={PRIMARY} />
                    <Text>STAF</Text>
                  </View>
                </View>
              </RadioButton.Group>
            </Card.Content>
          </Card>

          <Card style={styles.scaleCard}>
            <Card.Content>
              <Title style={styles.scaleTitle}>PANDUAN MENGISI</Title>
              <Paragraph style={[styles.surveyIntroText, { marginBottom: 12 }]}>
                Sila tandakan pada pilihan anda berdasarkan skala berikut:
              </Paragraph>
              <View style={styles.scaleLegend}>
                {[
                  { num: 1, text: 'Tidak Memuaskan' },
                  { num: 2, text: 'Kurang Memuaskan' },
                  { num: 3, text: 'Memuaskan' },
                  { num: 4, text: 'Baik' },
                  { num: 5, text: 'Cemerlang' }
                ].map((item) => (
                  <View key={item.num} style={styles.scaleItem}>
                    <Surface style={styles.scaleNumber} elevation={0}>
                      <Text style={styles.scaleNumberText}>{item.num}</Text>
                    </Surface>
                    <Text style={styles.scaleText}>{item.text}</Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.questionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>PENILAIAN TERHADAP :</Title>
              
              <QuestionRow 
                questionKey="koleksiBuku"
                question="1. Koleksi buku rujukan di perpustakaan mencukupi"
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />
              
              <QuestionRow 
                questionKey="koleksiSoalan"
                question="2. Koleksi soalan peperiksaan, laporan tahunan industri dan lain-lain mencukupi"
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />
              
              <QuestionRow 
                questionKey="koleksiMembantu"
                question="3. Koleksi perpustakaan membantu dalam proses pengajaran dan pembelajaran"
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />
              
              <QuestionRow 
                questionKey="prosesPinjaman"
                question="4. Proses pinjaman dan pemulangan bahan rujukan"
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />
              
              <QuestionRow 
                questionKey="layananPetugas"
                question="5. Layanan petugas kaunter perpustakaan"
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="stafMembantu"
                question="6. Staf perpustakaan membantu ketika memerlukan bantuan dan pertanyaan."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="peralatanKomputer"
                question="7. Kemudahan peralatan komputer mencukupi."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="penepahanBilik"
                question="8. Penempahan bilik dan peralatan mudah dilakukan."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="sistemWebOpac"
                question="9. Sistem WebOpac membantu untuk membuat carian bahan."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="penyusunanBuku"
                question="10. Penyusunan buku perpustakaan teratur dan sistematik."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />

              <QuestionRow 
                questionKey="persekitaran"
                question="11. Persekitaran dan sistem penghawa dingin perpustakaan."
                responses={libraryResponses}
                onChange={handleLibraryResponseChange}
              />
            </Card.Content>
          </Card>

          <Card style={styles.commentsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Nyatakan sebarang cadangan bagi menambahbaik perkhidmatan perpustakaan.</Title>
              <TextInput
                mode="outlined"
                multiline
                numberOfLines={4}
                value={libraryResponses.cadangan}
                onChangeText={(text) => handleLibraryResponseChange('cadangan', text)}
                style={styles.commentsInput}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
                placeholder="Masukkan cadangan anda di sini..."
                placeholderTextColor="#9CA3AF"
              />
            </Card.Content>
          </Card>

          <View style={styles.submitContainer}>
            <Button 
              mode="contained" 
              onPress={handleSubmit}
              style={styles.submitButton}
              buttonColor={PRIMARY}
            >
              HANTAR
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (currentPage === 'survey' && selectedSurvey === 'UIDM') {
    return (
      <SafeAreaView style={styles.container}>
          <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage('menu')}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
  
              <Text style={styles.headerTitle}>Soal Selidik</Text>
  
              <View style={{ width: 40 }} />
          </LinearGradient>

        <ScrollView style={styles.content}>
          <Card style={styles.surveyIntroCard}>
            <Card.Content>
              <Title style={styles.surveyIntroTitle}>
                BORANG SOAL SELIDIK KEPUASAN PELANGGAN UIDM
              </Title>
              <Paragraph style={styles.surveyIntroText}>
                Memenuhi kehendak pelanggan merupakan perkara yang sangat penting dalam perkhidmatan kami. 
                Anda boleh membantu kami mengekalkan kualiti perkhidmatan yang diberi.
              </Paragraph>
              <Paragraph style={[styles.surveyIntroText, { marginTop: 8 }]}>
                Terima kasih kerana anda telah meluangkan sedikit masa untuk membantu kami meningkatkan kualiti 
                perkhidmatan di bahagian ini. Sila beri maklumat yang diperlukan pada soalan-soalan yang disediakan 
                dengan menulis atau menanda di mana perlu.
              </Paragraph>
            </Card.Content>
          </Card>

          <Card style={styles.formCard}>
            <Card.Content>
              {/* PROGRAM DROPDOWN - UPDATED */}
              <Text style={styles.inputLabel}>Program / Aktiviti *</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setShowProgramDropdown(!showProgramDropdown)}
              >
                <Text style={uidmResponses.program ? styles.dropdownText : styles.dropdownPlaceholder}>
                  {uidmResponses.program || 'Sila Pilih Nama Program'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#6B7280" />
              </TouchableOpacity>

              {showProgramDropdown && (
                <ScrollView style={styles.dropdownMenu} nestedScrollEnabled={true}>
                  {programs.map((prog) => (
                    <TouchableOpacity
                      key={prog}
                      style={styles.dropdownItem}
                      onPress={() => {
                        handleUidmResponseChange('program', prog);
                        setShowProgramDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{prog}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              <Text style={[styles.inputLabel, { marginTop: 16 }]}>Tarikh *</Text>
              <TextInput
                mode="outlined"
                value={uidmResponses.tarikh}
                onChangeText={(text) => handleUidmResponseChange('tarikh', text)}
                placeholder="dd-mm-yyyy"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
              />

              {/* JABATAN DROPDOWN - UPDATED */}
              <Text style={[styles.inputLabel, { marginTop: 16 }]}>Jabatan / Unit *</Text>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setShowJabatanDropdown(!showJabatanDropdown)}
              >
                <Text style={uidmResponses.jabatanUnit ? styles.dropdownText : styles.dropdownPlaceholder}>
                  {uidmResponses.jabatanUnit || 'Sila Pilih Jabatan'}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#6B7280" />
              </TouchableOpacity>

              {showJabatanDropdown && (
                <ScrollView style={styles.dropdownMenu} nestedScrollEnabled={true}>
                  {jabatanList.map((jab) => (
                    <TouchableOpacity
                      key={jab}
                      style={styles.dropdownItem}
                      onPress={() => {
                        handleUidmResponseChange('jabatanUnit', jab);
                        setShowJabatanDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{jab}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              <Text style={[styles.inputLabel, { marginTop: 16 }]}>Taraf Jawatan *</Text>
              <RadioButton.Group
                onValueChange={(value) => handleUidmResponseChange('tarafJawatan', value)}
                value={uidmResponses.tarafJawatan}
              >
                <View style={styles.radioRow}>
                  <View style={styles.radioItem}>
                    <RadioButton.Android value="kakitangan" color={PRIMARY} />
                    <Text>Kakitangan</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton.Android value="pelajar" color={PRIMARY} />
                    <Text>Pelajar</Text>
                  </View>
                </View>
              </RadioButton.Group>
            </Card.Content>
          </Card>

          <Card style={styles.scaleCard}>
            <Card.Content>
              <Title style={styles.scaleTitle}>Skala Penilaian</Title>
              <View style={styles.scaleLegend}>
                {[
                  { num: 1, text: 'Tidak Memuaskan' },
                  { num: 2, text: 'Kurang Memuaskan' },
                  { num: 3, text: 'Memuaskan' },
                  { num: 4, text: 'Baik' },
                  { num: 5, text: 'Cemerlang' }
                ].map((item) => (
                  <View key={item.num} style={styles.scaleItem}>
                    <Surface style={styles.scaleNumber} elevation={0}>
                      <Text style={styles.scaleNumberText}>{item.num}</Text>
                    </Surface>
                    <Text style={styles.scaleText}>{item.text}</Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.questionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>PERKHIDMATAN KHIDMAT PELANGGAN</Title>
              
              <QuestionRow 
                questionKey="kemahiran"
                question="Kemahiran pegawai menyelesaikan masalah"
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="layanan"
                question="Layanan perkhidmatan urusan di kaunter."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="bersedia"
                question="Staf bersedia memberi layanan yang baik dan mesra"
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="maklumat"
                question="Staf memberi maklumat berkaitan alatan yang digunakan."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="penerangan"
                question="Penerangan yang jelas dan mudah difahami."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
            </Card.Content>
          </Card>

          <Card style={styles.questionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>PERKHIDMATAN PINJAMAN PERALATAN MULTIMEDIA</Title>
              
              <QuestionRow 
                questionKey="tempohProses"
                question="Tempoh proses dalam masa 3 hari bekerja."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="peralatanSesuai"
                question="Peralatan yang diberikan bersesuaian dengan majlis."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="perkhidmatanDipohon"
                question="Perkhidmatan disediakan seperti yang dipohon."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="tempohPemasangan"
                question="Tempoh masa pemasangan peralatan siaraya."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
              
              <QuestionRow 
                questionKey="fotografi"
                question="Penyediaan khidmat fotografi dan rakaman video."
                responses={uidmResponses}
                onChange={handleUidmResponseChange}
              />
            </Card.Content>
          </Card>

          <Card style={styles.commentsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>LAIN-LAIN CADANGAN</Title>
              <TextInput
                mode="outlined"
                multiline
                numberOfLines={4}
                value={uidmResponses.cadangan}
                onChangeText={(text) => handleUidmResponseChange('cadangan', text)}
                style={styles.commentsInput}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
                placeholder="Masukkan cadangan anda di sini..."
                placeholderTextColor="#9CA3AF"
              />
            </Card.Content>
          </Card>

          <View style={styles.submitContainer}>
            <Button 
              mode="contained" 
              onPress={handleSubmit}
              style={styles.submitButton}
              buttonColor={PRIMARY}
            >
              HANTAR
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (currentPage === 'survey') {
    return (
      <SafeAreaView style={styles.container}>
          <LinearGradient colors={[PRIMARY, '#E88B5C']} style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={() => setCurrentPage('identification')}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
  
              <Text style={styles.headerTitle}>Soal Selidik</Text>
  
              <View style={{ width: 40 }} />
          </LinearGradient>
        
        <ScrollView style={styles.content}>
          <Card style={styles.surveyIntroCard}>
            <Card.Content>
              <Title style={styles.surveyIntroTitle}>
                BORANG SOAL SELIDIK KEPUASAN PELANGGAN PENGGUNAAN MAKMAL KOMPUTER DAN CAPAIAN WIFI / INTERNET
              </Title>
              <Paragraph style={styles.surveyIntroText}>
                Pihak USTM, POLIMAS berterima kasih atas kesediaan para pelajar dan staf menjawab soal selidik ini. 
                Dapatan kajian ini akan digunakan untuk meningkatkan kualiti kemudahan dan perkhidmatan capaian 
                Internet tanpa wayar (Wifi) dan makmal komputer di POLIMAS.
              </Paragraph>
            </Card.Content>
          </Card>

          <Card style={styles.userInfoCard}>
            <Card.Content>
              <View style={styles.userInfoRow}>
                <IconButton icon="account" size={20} iconColor={PRIMARY} style={styles.userInfoIcon} />
                <View style={styles.userInfoText}>
                  <Text style={styles.userInfoLabel}>Nama</Text>
                  <Text style={styles.userInfoValue}>{nama}</Text>
                </View>
              </View>
              
              <View style={styles.userInfoRow}>
                <IconButton icon="card-account-details" size={20} iconColor={PRIMARY} style={styles.userInfoIcon} />
                <View style={styles.userInfoText}>
                  <Text style={styles.userInfoLabel}>No. Kad Pengenalan</Text>
                  <Text style={styles.userInfoValue}>{kadPengenalan}</Text>
                </View>
              </View>
              
              <View style={styles.userInfoRow}>
                <IconButton icon="office-building" size={20} iconColor={PRIMARY} style={styles.userInfoIcon} />
                <View style={styles.userInfoText}>
                  <Text style={styles.userInfoLabel}>Jabatan / Unit</Text>
                  <Text style={styles.userInfoValue}>{jabatan}</Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.scaleCard}>
            <Card.Content>
              <Title style={styles.scaleTitle}>Skala Penilaian</Title>
              <View style={styles.scaleLegend}>
                {[
                  { num: 1, text: 'Sangat tidak memuaskan' },
                  { num: 2, text: 'Tidak memuaskan' },
                  { num: 3, text: 'Sederhana' },
                  { num: 4, text: 'Memuaskan' },
                  { num: 5, text: 'Sangat Memuaskan' }
                ].map((item) => (
                  <View key={item.num} style={styles.scaleItem}>
                    <Surface style={styles.scaleNumber} elevation={0}>
                      <Text style={styles.scaleNumberText}>{item.num}</Text>
                    </Surface>
                    <Text style={styles.scaleText}>{item.text}</Text>
                  </View>
                ))}
              </View>
            </Card.Content>
          </Card>

          <Card style={styles.questionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Penggunaan Makmal Komputer</Title>
              
              <QuestionRow 
                questionKey="q1"
                question="1. Makmal komputer dalam keadaan bersih, kemas dan selamat digunakan."
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q2"
                question="2. Kemudahan makmal komputer dilengkapi dengan kemudahan internet yang baik, komputer yang mencukupi serta berfungsi sepenuhnya, LCD projektor, Printer & layar yang berfungsi dengan baik."
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q3"
                question="3. Setiap komputer dilengkapi perisian yang terkini dan banyak membantu dalam menyediakan tugasan."
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q4"
                question="4. Susun atur komputer memudahkan sesi pengajaran / pembelajaran."
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q5"
                question="5. Pendawaian elektrik / rangkaian komputer kemas dan berfungsi."
                responses={responses}
                onChange={handleResponseChange}
              />
            </Card.Content>
          </Card>

          <Card style={styles.questionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Penggunaan Wifi / Internet POLIMAS</Title>
              
              <QuestionRow 
                questionKey="q6"
                question="1. Kemudahan Capaian Wifi pelajar dan staf di POLIMAS"
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q7"
                question="2. Liputan (coverage) capaian Wifi pelajar dan staf di POLIMAS"
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q8"
                question="3. Kelajuan capaian Wifi pelajar dan staf di POLIMAS"
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q9"
                question="4. Kualiti perkhidmatan Wifi di dalam POLIMAS"
                responses={responses}
                onChange={handleResponseChange}
              />
              
              <QuestionRow 
                questionKey="q10"
                question="5. Had capaian yang ditetapkan dan dibenarkan bagi Wifi pelajar dan staf di POLIMAS"
                responses={responses}
                onChange={handleResponseChange}
              />
            </Card.Content>
          </Card>

          <Card style={styles.commentsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Cadangan dan komen penambahbaikkan</Title>
              <TextInput
                mode="outlined"
                multiline
                numberOfLines={4}
                value={responses.comments}
                onChangeText={(text) => handleResponseChange('comments', text)}
                style={styles.commentsInput}
                outlineColor="#E5E7EB"
                activeOutlineColor={PRIMARY}
                placeholder="Masukkan cadangan anda di sini..."
                placeholderTextColor="#9CA3AF"
              />
            </Card.Content>
          </Card>

          <View style={styles.submitContainer}>
            <Text style={styles.thankYouText}>
              Terima kasih di atas kerjasama yang diberikan. Maklumbalas anda amatlah dihargai.
            </Text>
            <Button 
              mode="contained" 
              onPress={handleSubmit}
              style={styles.submitButton}
              buttonColor={PRIMARY}
            >
              HANTAR
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const PRIMARY = '#D36B34';
const PRIMARY_LIGHT = '#E88B5C';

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
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  introCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  introText: {
    textAlign: 'center',
    color: '#6B7280',
  },
  surveyCard: {
    marginBottom: 8,
    borderRadius: 8,
  },
  ustmCard: {
    backgroundColor: PRIMARY,
  },
  uidmCard: {
    backgroundColor: '#10B981',
  },
  libraryCard: {
    backgroundColor: '#3B82F6',
  },
  surveyCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  surveyIcon: {
    margin: 0,
  },
  surveyTextContainer: {
    flex: 1,
    marginLeft: 8,
  },
  surveyTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  descCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  descText: {
    fontSize: 13,
    color: '#6B7280',
  },
  identificationCard: {
    backgroundColor: 'white',
    padding: 16,
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: 24,
    backgroundColor: '#FDE9DF',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  identificationTitle: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  identificationText: {
    textAlign: 'center',
    color: '#6B7280',
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'white',
    marginBottom: 4,
  },
  helperText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 24,
  },
  startButton: {
    paddingVertical: 8,
  },
  surveyIntroCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  surveyIntroTitle: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  surveyIntroText: {
    fontSize: 13,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 20,
  },
  userInfoCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  userInfoIcon: {
    margin: 0,
    padding: 0,
  },
  userInfoText: {
    marginLeft: 8,
    flex: 1,
  },
  userInfoLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  userInfoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  formCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#1F2937',
  },
  dropdownPlaceholder: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  dropdownMenu: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    maxHeight: 200,
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownItemText: {
  fontSize: 14,
  color: '#1F2937',
  },
  // END DROPDOWN STYLES
  dropdownButton: {
  justifyContent: 'flex-start',
  borderColor: '#E5E7EB',
  },
  dropdownContent: {
  justifyContent: 'flex-start',
  },
  radioRow: {
    flexDirection: 'row',
    gap: 24,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scaleCard: {
    marginBottom: 16,
    backgroundColor: '#FFF9E6',
  },
  scaleTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  scaleLegend: {
    gap: 8,
  },
  scaleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  scaleNumber: {
    backgroundColor: '#FFD54F',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  scaleNumberText: {
    fontWeight: '700',
    fontSize: 14,
  },
  scaleText: {
    fontSize: 13,
    flex: 1,
  },
  questionsCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  questionRow: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  questionText: {
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 20,
    color: '#1F2937',
  },
  scaleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  scaleButton: {
    flex: 1,
    borderRadius: 20,
  },
  scaleButtonContent: {
    paddingVertical: 4,
  },
  scaleButtonLabel: {
    fontSize: 14,
  },
  scaleButtonSelected: {
    backgroundColor: PRIMARY,
  },
  commentsCard: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  commentsInput: {
    backgroundColor: 'white',
    minHeight: 100,
  },
  submitContainer: {
    marginBottom: 32,
    alignItems: 'center',
  },
  thankYouText: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 13,
    color: '#6B7280',
    paddingHorizontal: 16,
  },
  submitButton: {
    paddingHorizontal: 48,
  },
});