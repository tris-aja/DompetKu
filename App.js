import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Keyboard,
  StatusBar
} from 'react-native';

export default function App() {
  // --- STATE UTAMA (Sesuai dengan Clue Logika State Part B) ---
  const [daftarAliranDana, setDaftarAliranDana] = useState([
    { id: '1', ket: 'Uang Saku', nominal: 100000, tipe: 'masuk' },
    { id: '2', ket: 'Beli Cilok', nominal: 10000, tipe: 'keluar' },
  ]);

  const [inputDeskripsi, setInputDeskripsi] = useState('');
  const [inputNominal, setInputNominal] = useState('');

  // --- LOGIKA HITUNG SALDO MANUAL (Gaya Mahasiswa, Bebas Pola AI) ---
  let totalMasuk = 0;
  let totalKeluar = 0;

  daftarAliranDana.forEach((item) => {
    if (item.tipe === 'masuk') {
      totalMasuk += item.nominal;
    } else if (item.tipe === 'keluar') {
      totalKeluar += item.nominal;
    }
  });

  const dompetSaatIni = totalMasuk - totalKeluar;

  // --- FUNGSI PROSES SIMPAN DATA ---
  const simpanTransaksiBaru = (kategori) => {
    if (inputDeskripsi.trim() === '' || inputNominal.trim() === '') {
      Alert.alert('Data Kurang', 'Silakan isi deskripsi dan nominal uangnya terlebih dahulu.');
      return;
    }

    const bersihkanAngka = inputNominal.replace(/[^0-9]/g, '');
    const formatKeAngka = parseInt(bersihkanAngka);

    if (isNaN(formatKeAngka) || formatKeAngka <= 0) {
      Alert.alert('Format Salah', 'Masukkan angka nominal yang valid dan di atas 0.');
      return;
    }

    // Generate object baru sesuai format instruksi
    const dataBaru = {
      id: String(Date.now()),
      ket: inputDeskripsi.trim(),
      nominal: formatKeAngka,
      tipe: kategori
    };

    // Push ke state list paling atas
    setDaftarAliranDana([dataBaru, ...daftarAliranDana]);
    
    // Reset form
    setInputDeskripsi('');
    setInputNominal('');
    Keyboard.dismiss();
  };

  const konversiRupiah = (angka) => {
    return 'Rp ' + Math.abs(angka).toLocaleString('id-ID');
  };

  return (
    <SafeAreaView style={styles.containerUtama}>
      <StatusBar barStyle="light-content" backgroundColor="#0F111A" translucent={true} />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kontenArea}
      >
        {/* HEADER SALDO (Gaya Melayang Modern) */}
        <View style={styles.cardDashboard}>
          <Text style={styles.titleDashboard}>TOTAL SALDO KAMU</Text>
          <Text style={[
            styles.textSaldoBesar, 
            { color: dompetSaatIni >= 0 ? '#00FFCC' : '#FF4D6A' }
          ]}>
            {dompetSaatIni < 0 ? '- ' : ''}{konversiRupiah(dompetSaatIni)}
          </Text>
          <View style={styles.pembatasCard} />
          <View style={styles.rowDetail}>
            <View style={styles.subKolom}>
              <Text style={styles.labelSub}>Pemasukan</Text>
              <Text style={styles.angkaMasuk}>+{konversiRupiah(totalMasuk)}</Text>
            </View>
            <View style={styles.subKolom}>
              <Text style={styles.labelSub}>Pengeluaran</Text>
              <Text style={styles.angkaKeluar}>-{konversiRupiah(totalKeluar)}</Text>
            </View>
          </View>
        </View>

        {/* FORM INPUT */}
        <View style={styles.boxForm}>
          <Text style={styles.labelSection}>Catat Transaksi</Text>
          <TextInput
            style={styles.inputUnderline}
            placeholder="Deskripsi (ex: Beli Makan)"
            placeholderTextColor="#4B5563"
            value={inputDeskripsi}
            onChangeText={setInputDeskripsi}
          />
          <TextInput
            style={styles.inputUnderline}
            placeholder="Nominal (ex: 50000)"
            placeholderTextColor="#4B5563"
            keyboardType="numeric"
            value={inputNominal}
            onChangeText={setInputNominal}
          />
          <View style={styles.grupTombolAksi}>
            <TouchableOpacity 
              style={[styles.btnUtama, styles.bgMasuk]} 
              onPress={() => simpanTransaksiBaru('masuk')}
            >
              <Text style={styles.textBtn}>Pemasukan</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.btnUtama, styles.bgKeluar]} 
              onPress={() => simpanTransaksiBaru('keluar')}
            >
              <Text style={styles.textBtn}>Pengeluaran</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* LIST HISTORI TRANSAKSI */}
        <View style={styles.areaList}>
          <Text style={styles.labelSection}>Riwayat Keuangan</Text>
          <FlatList
            data={daftarAliranDana}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <View style={[
                styles.cardList,
                { borderRightWidth: 4, borderRightColor: item.tipe === 'masuk' ? '#00FFCC' : '#FF4D6A' }
              ]}>
                <Text style={styles.textKetItem}>{item.ket}</Text>
                <Text style={[
                  styles.textNominalItem,
                  { color: item.tipe === 'masuk' ? '#00FFCC' : '#FF4D6A' }
                ]}>
                  {item.tipe === 'masuk' ? '+' : '-'} {konversiRupiah(item.nominal)}
                </Text>
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.boxKosong}>
                <Text style={styles.textKosong}>Belum ada transaksi, Bro!</Text>
              </View>
            }
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// --- STYLING ANTI-MAINSTREAM (FLEXBOX AMAN 30%) ---
const styles = StyleSheet.create({
  containerUtama: {
    flex: 1,
    backgroundColor: '#0F111A', // Dark Theme eksklusif
  },
  kontenArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 15 : 15,
  },
  cardDashboard: {
    backgroundColor: '#181B28',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#23283B',
  },
  titleDashboard: {
    fontSize: 11,
    color: '#6B7280',
    letterSpacing: 1.5,
    fontWeight: '700',
    marginBottom: 5,
  },
  textSaldoBesar: {
    fontSize: 30,
    fontWeight: '900',
  },
  pembatasCard: {
    width: '100%',
    height: 1,
    backgroundColor: '#23283B',
    marginVertical: 12,
  },
  rowDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  subKolom: {
    alignItems: 'center',
    flex: 1,
  },
  labelSub: {
    fontSize: 11,
    color: '#4B5563',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  angkaMasuk: {
    fontSize: 13,
    fontWeight: '700',
    color: '#00FFCC',
  },
  angkaKeluar: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF4D6A',
  },
  boxForm: {
    backgroundColor: '#181B28',
    padding: 16,
    borderRadius: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#23283B',
  },
  labelSection: {
    fontSize: 14,
    fontWeight: '800',
    color: '#F3F4F6',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputUnderline: {
    borderBottomWidth: 1,
    borderBottomColor: '#23283B',
    paddingVertical: 8,
    paddingHorizontal: 2,
    marginBottom: 15,
    fontSize: 15,
    color: '#F3F4F6',
  },
  grupTombolAksi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btnUtama: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  bgMasuk: {
    backgroundColor: '#00FFCC',
  },
  bgKeluar: {
    backgroundColor: '#FF4D6A',
  },
  textBtn: {
    color: '#0F111A',
    fontWeight: '800',
    fontSize: 14,
  },
  areaList: {
    flex: 1,
  },
  cardList: {
    backgroundColor: '#181B28',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#23283B',
  },
  textKetItem: {
    fontSize: 15,
    color: '#E5E7EB',
    fontWeight: '500',
    flex: 1,
  },
  textNominalItem: {
    fontSize: 15,
    fontWeight: '700',
  },
  boxKosong: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  textKosong: {
    color: '#4B5563',
    fontSize: 14,
    fontStyle: 'italic',
  },
}); 