import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Database, GitBranch, AlertCircle, ExternalLink } from 'lucide-react';

// Clickable data sources with real URLs
const SOURCES = [
  {
    no: 1,
    name: 'BPJS Kesehatan',
    dataset: 'Data Sampel Kontekstual Edisi 2025',
    variable: 'Data klaim rawat inap (Rumah Sakit), rawat jalan (Puskesmas), dan kode diagnosis ICD-10 untuk Diabetes, Kesehatan Mental, serta Kardiovaskular.',
    url: 'https://drive.google.com/drive/folders/1tt8MCeTUJ703B9FRGwUe_88ZqTsLGkZf',
    urlLabel: 'Akses Dataset (Google Drive)',
  },
  {
    no: 2,
    name: 'Badan Pusat Statistik (BPS)',
    dataset: 'Proyeksi Penduduk Kalsel 2020–2035',
    variable: 'Persentase penduduk lanjut usia (usia ≥60 tahun) per kabupaten/kota. Semakin tinggi proporsi lansia, semakin rentan wilayah terhadap penyakit degeneratif.',
    url: 'https://www.bps.go.id/',
    urlLabel: 'Kunjungi Website BPS',
  },
  {
    no: 3,
    name: 'Dinas Kesehatan Prov. Kalimantan Selatan',
    dataset: 'Profil Kesehatan Kalsel 2023',
    variable: 'Perbandingan antara biaya pengobatan (kuratif) dengan kemampuan keuangan daerah (APBD). Jika porsi ini terlalu besar, keuangan daerah terancam.',
    url: 'https://ppid.dinkeskalsel.id/',
    urlLabel: 'Kunjungi Website Dinkes Kalsel',
  },
  {
    no: 4,
    name: 'Kementerian Kesehatan RI',
    dataset: 'Indikator Kesehatan Nasional 2024',
    variable: 'Angka prevalensi (seberapa banyak orang yang terkena) penyakit tidak menular (PTM) di tiap wilayah sebagai acuan prediksi pertumbuhan kasus.',
    url: 'https://www.kemkes.go.id/',
    urlLabel: 'Kunjungi Website Kemenkes',
  },
];

const FLOW_STEPS = [
  {
    icon: Database,
    label: 'Langkah 1: Pengumpulan Data',
    desc: 'Data klaim BPJS (rawat inap dan puskesmas) ditambah data demografi BPS (persentase lansia) ditambah data keuangan daerah (APBD) dikumpulkan per kabupaten/kota.',
  },
  {
    icon: GitBranch,
    label: 'Langkah 2: Kalkulasi Skor Risiko',
    desc: 'Setiap daerah dinilai berdasarkan 3 faktor: (1) Seberapa cepat kasus tumbuh, (2) Seberapa banyak penduduk lanjut usia, (3) Seberapa besar porsi biaya kesehatan terhadap APBD.',
  },
  {
    icon: AlertCircle,
    label: 'Langkah 3: Klasifikasi Zona Bahaya',
    desc: 'Merah = kasus tumbuh lebih dari 15% per tahun dan keuangan daerah kewalahan. Kuning = tumbuh 5 hingga 15%, perlu diwaspadai. Hijau = tumbuh kurang dari 5%, kondisi masih aman.',
  },
  {
    icon: BookOpen,
    label: 'Langkah 4: Simulasi Kebijakan',
    desc: 'Dashboard menghitung ulang proyeksi secara otomatis jika anggaran skrining dini dinaikkan, sehingga pengambil kebijakan bisa melihat dampak nyatanya sebelum memutuskan.',
  },
];

const MethodologySection = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl"
  >
    {/* Header */}
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
      <div className="p-2.5 bg-blue-500/15 rounded-xl text-blue-400 border border-blue-500/20">
        <BookOpen size={22} />
      </div>
      <div>
        <h3 className="text-xl font-heading font-bold text-slate-100">Metodologi & Sumber Data</h3>
        <p className="text-slate-400 text-sm mt-0.5">
          Bagaimana dashboard ini bekerja dan dari mana datanya berasal. Klik tautan di bawah untuk mengakses sumber aslinya.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
      {/* Flow Diagram */}
      <div>
        <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-5">Cara Kerja Model Prediksi</h4>
        <div className="flex flex-col gap-0">
          {FLOW_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <Icon size={18} className="text-blue-400" />
                  </div>
                  {i < FLOW_STEPS.length - 1 && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-blue-900/60 to-transparent my-1.5 min-h-[20px]" />
                  )}
                </div>
                <div className="pb-6">
                  <p className="font-bold text-slate-200 text-sm">{step.label}</p>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clickable Data Sources */}
      <div>
        <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-5">Referensi Sumber Data (Klik untuk Akses)</h4>
        <div className="flex flex-col gap-3">
          {SOURCES.map(s => (
            <div key={s.no}
              className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 hover:border-blue-500/40 transition-all group"
            >
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 text-[12px] font-black text-blue-400 mt-0.5">
                  {s.no}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-200 text-sm">{s.name}</p>
                  <p className="text-blue-400 text-[11px] font-semibold mt-0.5">{s.dataset}</p>
                  <p className="text-slate-400 text-[11px] mt-1.5 leading-relaxed">{s.variable}</p>
                  {/* Clickable Link */}
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-[11px] font-bold text-blue-400 hover:text-cyan-300 bg-blue-900/20 hover:bg-blue-900/40 border border-blue-700/40 hover:border-blue-500/60 px-3 py-1.5 rounded-lg transition-all"
                  >
                    <ExternalLink size={11} />
                    {s.urlLabel}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Disclaimer */}
    <div className="mt-6 p-4 rounded-xl bg-amber-900/10 border border-amber-500/20 flex items-start gap-3">
      <AlertCircle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
      <p className="text-amber-300/80 text-xs leading-relaxed">
        <strong className="text-amber-300">Catatan Penting:</strong> Dashboard ini menggunakan data sampel representatif dari BPJS Kesehatan Edisi 2025 dan proyeksi demografi BPS. Angka-angka yang ditampilkan adalah hasil estimasi model statistik untuk keperluan simulasi kebijakan dalam rangka kompetisi{' '}
        <strong>Satria Data SEC</strong>, bukan angka klaim definitif untuk keperluan akuntansi resmi. Dibuat oleh{' '}
        <strong className="text-amber-200">Tim Corion</strong>.
      </p>
    </div>
  </motion.div>
);

export default MethodologySection;
