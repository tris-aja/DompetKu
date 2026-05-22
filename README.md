# Tugas UTS Praktikum Pemrograman Mobile - Dompet Kampus (Expense Tracker)

Repository ini dibuat untuk memenuhi tugas Ujian Tengah Semester (UTS) mata kuliah Pemrograman Mobile (Part B: Soal Praktek). Aplikasi ini bernama **DompetKu**, sebuah platform pencatat keuangan pribadi sederhana (*Expense Tracker*) yang dibangun menggunakan framework **React Native**.

---

## 👤 Identitas Mahasiswa
* **Nama** : Trisa Deanna Viona Siregar
* **NIM** : 243303621264
* **Kelas** : 4 Pagi B
* **Prodi** : Sistem Informasi

---

## 📜 Deskripsi Proyek & Fitur Utama
Aplikasi **DompetKu** dirancang untuk membantu mahasiswa dalam mengelola dan mencatat aktivitas sirkulasi keuangan (pemasukan dan pengeluaran) secara *real-time*. Proyek ini berfokus pada implementasi arsitektur dasar React Native, di antaranya:
1. **State Management Array**: Mengelola penambahan data list transaksi secara dinamis ke dalam komponen `useState`.
2. **Dynamic Header Saldo**: Menampilkan kalkulasi sisa dana dari rumus manual (`Total Pemasukan - Total Pengeluaran`).
3. **Form Input Handling & Filtering**: Menerima input deskripsi keperluan serta nominal angka dengan validasi filter karakter non-angka secara otomatis (`keyboardType="numeric"`).
4. **Interactive FlatList**: Menampilkan riwayat log aliran dana secara urut menggunakan komponen performa tinggi `FlatList`.
5. **Conditional Styling (UI/UX)**: Memberikan indikator warna visual yang kontras berdasarkan tipe transaksi (Warna **Hijau Neon** untuk Pemasukan dan Warna **Merah Neon** untuk Pengeluaran).

---

## 🎒 Struktur Data State (Logic Compliance)
Sesuai dengan petunjuk logika (*Clue State*) yang diberikan pada soal ujian, aplikasi ini menggunakan struktur data objek di dalam state array sebagai berikut:
```javascript
const [catatanKeuangan, setCatatanKeuangan] = useState([
  { id: '1', ket: 'Uang Saku', nominal: 100000, tipe: 'masuk' },
  { id: '2', ket: 'Beli Cilok', nominal: 10000, tipe: 'keluar' },
]);
```

---

## 📸 Screenshot (Running on Physical Device)
<div align="center">
  <table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; border-color: #30363d; text-align: center;">
    <thead>
      <tr style="background-color: #161b22;">
        <th width="260"><b>Tampilan Utama</b></th>
        <th width="260"><b>Tambah Transaksi</b></th>
        <th width="260"><b>Riwayat Transaksi</b></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td align="center" valign="top">
          <img src="./screenshots/1_initial_state.jpg" width="230" /><br /><br />
          <sub><b>1. Tampilan Awal Aplikasi (Default Initial State)</b><br />Menampilkan kondisi dashboard awal saat aplikasi pertama kali dibuka dengan data bawaan.</sub>
        </td>
        <td align="center" valign="top">
          <img src="./screenshots/2_proses_input.jpg" width="230" /><br /><br />
          <sub><b>2. Pengujian Pengisian Form Input Transaksi</b><br />Proses pengetikan dan interaksi data transaksi baru pada kolom formulir.</sub>
        </td>
        <td align="center" valign="top">
          <img src="./screenshots/3_hasil_akhir.jpg" width="230" /><br /><br />
          <sub><b>3. Hasil Pembaruan Saldo & Riwayat (Real-Time State Update)</b><br />Hasil akhir manipulasi saldo total dan list history setelah data berhasil didorong masuk.</sub>
        </td>
      </tr>
    </tbody>
  </table>
</div>

---

## Cara Menjalankan
1. **Clone repositori**: git clone [https://github.com/tris-aja/UTS-DompetKu-App.git](https://github.com/tris-aja/UTS-DompetKu-App.git)
2. **Masuk ke direktori project:**: cd DompetKu-App
3. **Install dependensi**: npm install
4. **Jalankan project**: npx expo start
5. **Scan QR Code menggunakan aplikasi Expo Go di HP fisik Anda.**