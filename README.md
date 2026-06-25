# Kalsel Policy Simulator (Satria Data SEC Edition)

Sebuah sistem dashboard simulasi prediksi interaktif berbasis web untuk memproyeksikan dan menganalisis dampak kebijakan pencegahan dini (skrining) terhadap beban klaim penyakit katastropik BPJS Kesehatan di Provinsi Kalimantan Selatan pada periode 2026 hingga 2030. Dikembangkan oleh **Tim Corion** untuk kompetisi **Satria Data SEC Edition**.

---

## 🎯 Latar Belakang & Tujuan
Tingginya beban finansial yang ditanggung oleh BPJS akibat penyakit katastropik—khususnya **Diabetes Melitus, Kesehatan Jiwa, serta Jantung dan Stroke**—menuntut adanya kebijakan alokasi anggaran yang tepat sasaran. Aplikasi ini hadir sebagai *Decision Support System* (DSS) untuk para pemangku kebijakan, memungkinkan mereka melihat langsung **efek sebab-akibat** dari penaikan anggaran pencegahan terhadap prediksi beban biaya di tiap Kabupaten/Kota di Kalsel.

## ✨ Fitur Utama
1. **Interactive Policy Slider:** Slider interaktif untuk mengubah persentase kenaikan anggaran skrining dini (0% hingga 50%), yang secara real-time mengubah proyeksi di seluruh komponen dashboard.
2. **Kategori Penyakit (Disease Mode):** Navigasi spesifik yang memungkinkan simulasi berfokus pada ringkasan keseluruhan (Overview), Diabetes Melitus, Kesehatan Jiwa, atau Jantung & Stroke.
3. **KPI & Status Risiko (Cards):** Menyajikan total estimasi beban anggaran tahun depan, persentase lonjakan biaya, status risiko keseluruhan provinsi (Safe, Warning, Danger), serta estimasi uang negara yang berhasil dihemat (Savings).
4. **Predictive Analytics Chart (2020-2030):** Grafik tren (Recharts) yang menggabungkan data historis asli (2020-2025) dengan rentang proyeksi masa depan (2026-2030) yang diapit oleh *Lower* dan *Upper Bound*.
5. **Kalsel Risk Heatmap:** Visualisasi peta geospasial (Leaflet) yang memetakan zona risiko setiap kabupaten/kota (Hijau: Aman, Kuning: Waspada, Merah: Bahaya) berdasarkan hasil kalkulasi simulasi.
6. **Disease Cost Breakdown:** Grafik komposisi historis biaya klaim antar penyakit selama 5 tahun terakhir.
7. **SEC Policy AI Insights:** Panel narasi dinamis yang menerjemahkan angka-angka proyeksi menjadi insight teks komprehensif terkait efektivitas kebijakan anggaran yang sedang disimulasikan.

## 🧠 Alur Logika Simulasi (Simulation Logic)
Logika utama berada di dalam file `src/utils/dataGenerators.js`. Alur simulasi bekerja sebagai berikut:

1. **Input Parameter:** Pengguna mengubah slider kenaikan anggaran (budget increase) atau memilih jenis penyakit.
2. **Kalkulasi Prevention Factor:** Aplikasi menerapkan rumus dasar: `Setiap 10% kenaikan anggaran skrining berdampak pada penurunan pertumbuhan laju kasus sebesar 4.2%`.
3. **Proyeksi Per Wilayah:** 
   - Sistem memuat *profil dasar* dari 13 Kabupaten/Kota di Kalsel yang mencakup laju pertumbuhan alamiah, rasio lansia, dan beban klaim spesifik tiap daerah.
   - Angka pertumbuhan alamiah (raw growth) akan dikurangi oleh faktor pencegahan (prevention factor) menjadi `actualGrowth`.
   - `actualGrowth` diaplikasikan ke nilai *baseline beban absolut* tiap daerah untuk memprediksi angka tahun-tahun mendatang.
4. **Penentuan Threshold & Risiko (Risk Leveling):** 
   - Status setiap wilayah akan diklasifikasikan berjenjang. Status **Merah (Danger)** hanya diberikan jika wilayah tersebut mengalami **lonjakan persen pertumbuhan tinggi SEKALIGUS beban finansial absolutnya melampaui batas toleransi kapasitas fiskal** (mencegah penyakit berbiaya kecil tapi bertumbuh cepat tampak lebih berbahaya dari penyakit berbiaya sangat tinggi).
5. **Kalkulasi Penghematan (Savings):** Sistem secara *background* selalu menghitung proyeksi simulasi *tanpa intervensi* (0%), lalu mencari selisihnya dengan proyeksi hasil slider dari pengguna untuk mendapatkan besaran nilai rupiah yang berhasil dihemat bagi APBD.
6. **Re-rendering Visualisasi:** Seluruh Chart, KPI, Peta Leaflet, dan narasi Insight diperbarui seketika melalui alur *state management* React.

## 🛠️ Teknologi yang Digunakan
- **Core Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 4, Autoprefixer
- **Charts & Data Viz:** Recharts 3
- **Geospatial & Mapping:** Leaflet & React-Leaflet 5
- **Animations:** Framer Motion 12
- **Icons:** Lucide React
- **Linter:** Oxlint

## 📂 Struktur Direktori Utama
```text
Website Satda 2026/
├── dataset/                  # Folder dataset eksternal (analisis mentah)
├── public/                   # Static assets
├── src/
│   ├── components/           # Komponen UI React yang dapat digunakan ulang
│   │   ├── DiseaseBreakdownChart.jsx
│   │   ├── KalselHeatmap.jsx
│   │   ├── KPICards.jsx
│   │   ├── MethodologySection.jsx
│   │   ├── Navbar.jsx
│   │   ├── PolicySlider.jsx
│   │   └── PredictiveChart.jsx
│   ├── utils/
│   │   └── dataGenerators.js # Inti Logika Algoritma & Proyeksi Simulasi
│   ├── App.jsx               # Halaman Utama Dashboard (Integrasi Komponen)
│   ├── index.css             # Konfigurasi Tailwind CSS Global
│   └── main.jsx              # React DOM Entry Point
├── package.json
└── vite.config.js
```

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. **Pastikan prasyarat terpenuhi:**
   Komputer Anda harus sudah terinstal [Node.js](https://nodejs.org/) (versi LTS terbaru direkomendasikan).
2. **Buka terminal** di direktori root aplikasi.
3. **Instal dependensi:**
   ```bash
   npm install
   ```
4. **Jalankan *Development Server*:**
   ```bash
   npm run dev
   ```
5. **Akses Dashboard:**
   Buka browser Anda dan tuju ke alamat `http://localhost:5173` (atau sesuai port yang tampil di terminal).

## 📊 Sumber Data
Aplikasi ini didasarkan pada model yang merepresentasikan data asli, namun angka spesifik telah *disesuaikan untuk tujuan simulasi kompetisi*. Sumber inspirasi basis data:
- **BPJS Kesehatan:** Laporan Klaim dan Sampel Data Kontekstual JKN 2025.
- **Badan Pusat Statistik (BPS):** Data Demografi dan Rasio Lansia di wilayah Kalsel.
- **Kementerian Kesehatan RI & Dinkes Kalsel:** Laporan Prevalensi Penyakit Tidak Menular.

---
**Hak Cipta © 2026 Tim Corion.** Dibuat untuk *Satria Data SEC Edition*.
