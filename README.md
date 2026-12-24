# MedikaCare — Sistem Informasi Data Pasien

Aplikasi web antarmuka manajemen data pasien yang dibangun menggunakan **HTML5**, **CSS3**, dan **JavaScript (Vanilla)** tanpa framework tambahan.

## Fitur Utama

1. **Halaman Utama (Dashboard)**
   - Kartu statistik real-time (Total Pasien, Daftar Hari Ini, Rawat Inap / IGD, Penanganan Selesai).
   - Grafik distribusi jumlah pasien per poli.
   - Ringkasan komposisi status penanganan dan jenis layanan.
   - Daftar 5 pendaftaran pasien terbaru dengan tombol lihat detail cepat.
   - Jam lokal, sapaan waktu otomatis, dan mode tema terang/gelap.

2. **Formulir Input Data Pasien Dinamis**
   - Seluruh elemen input formulir dibangun menggunakan manipulasi DOM JavaScript (`document.createElement`).
   - Kolom lanjutan muncul otomatis sesuai jenis layanan:
     - **Rawat Inap**: Ruang/Nomor Kamar & Nama Penanggung Jawab/Wali.
     - **IGD**: Tingkat Kegawatdaruratan (triase) & Nama Pengantar/Wali.
   - Input tag interaktif untuk riwayat alergi (tambah dan hapus chip).
   - Perhitungan usia otomatis dari tanggal lahir serta penomoran rekam medis (No. RM) otomatis.
   - Validasi sisi klien lengkap (NIK 16 digit & cek duplikat, format nomor telepon, kolom wajib).

3. **Manipulasi DOM & Manajemen Data (CRUD)**
   - Tambah, lihat detail (modal), ubah, dan hapus data pasien dengan dialog konfirmasi kustom.
   - Pencarian real-time berdasarkan nama, NIK, No. RM, poli, atau keluhan.
   - Filter cepat dari sidebar maupun toolbar (Poli, Jenis Layanan, Status) dan pengurutan data.
   - Notifikasi toast dinamis untuk setiap aksi pengguna.
   - Ekspor data pasien terfilter ke format `.csv`.
   - Penyimpanan lokal di browser menggunakan `localStorage` beserta fitur reset data contoh.

4. **Tampilan Responsif (Desktop & Mobile)**
   - Layout menyesuaikan layar desktop, tablet, dan smartphone.
   - Sidebar berubah menjadi menu drawer pada layar kecil.
   - Tabel data otomatis berubah menjadi tampilan kartu yang nyaman dibaca di perangkat mobile.

## Struktur Folder

```text
sistem-data-pasien/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Demo Online

- Repository: https://github.com/titoherlambang20-beep/sistem-data-pasien
- Live Demo (GitHub Pages): https://titoherlambang20-beep.github.io/sistem-data-pasien/

## Cara Menjalankan

1. Buka langsung link Live Demo di atas (dapat diakses dari desktop maupun HP).
2. Atau buka folder `sistem-data-pasien` secara lokal, lalu klik dua kali file `index.html`.
3. Tidak memerlukan instalasi package atau server tambahan.

## Cara Mengunggah ke GitHub

```bash
git init
git add .
git commit -m "Inisialisasi aplikasi data pasien MedikaCare"
git branch -M main
git remote add origin https://github.com/titoherlambang20-beep/sistem-data-pasien.git
git push -u origin main
```

(Opsional) Aktifkan **GitHub Pages**: masuk ke **Settings → Pages**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
