// ==========================================================
// DATA GENERATORS - Kalsel Policy Simulator (Satria Data SEC)
// Tim Corion
// Sumber: BPJS Data Sampel Kontekstual Edisi 2025
// Penyakit: Diabetes Melitus (DM), Kesehatan Mental (KM), Jantung & Stroke
// ==========================================================

export const KALSEL_REGENCIES = [
  { id: '6371', name: 'Kota Banjarmasin',        lat: -3.3167, lng: 114.5901, type: 'urban'    },
  { id: '6372', name: 'Kota Banjarbaru',          lat: -3.4403, lng: 114.8301, type: 'urban'    },
  { id: '6303', name: 'Kab. Banjar',              lat: -3.3139, lng: 115.0882, type: 'suburban' },
  { id: '6304', name: 'Kab. Barito Kuala',        lat: -3.0039, lng: 114.5956, type: 'suburban' },
  { id: '6305', name: 'Kab. Tapin',               lat: -2.9349, lng: 115.0561, type: 'rural'    },
  { id: '6306', name: 'Kab. Hulu Sungai Selatan', lat: -2.7163, lng: 115.1586, type: 'rural'    },
  { id: '6307', name: 'Kab. Hulu Sungai Tengah',  lat: -2.5937, lng: 115.4211, type: 'rural'    },
  { id: '6308', name: 'Kab. Hulu Sungai Utara',   lat: -2.4288, lng: 115.1437, type: 'rural'    },
  { id: '6311', name: 'Kab. Balangan',            lat: -2.3323, lng: 115.5492, type: 'rural'    },
  { id: '6309', name: 'Kab. Tabalong',            lat: -1.9056, lng: 115.4519, type: 'rural'    },
  { id: '6310', name: 'Kab. Tanah Bumbu',         lat: -3.4311, lng: 115.6600, type: 'suburban' },
  { id: '6301', name: 'Kab. Tanah Laut',          lat: -3.9060, lng: 114.8520, type: 'suburban' },
  { id: '6302', name: 'Kab. Kotabaru',            lat: -3.0563, lng: 116.0358, type: 'suburban' },
];

// ============================================================
// PROFIL PER WILAYAH
// - dmBurden    : estimasi klaim diabetes (Miliar Rp, tahun dasar 2025)
// - mentalBurden: estimasi klaim kesehatan jiwa (Miliar Rp)
// - cardiacBurden: estimasi klaim jantung & stroke (Miliar Rp)
// - dmGrowth, kmGrowth, cardiacGrowth: laju pertumbuhan kasus per tahun (%)
//
// Proporsi per penyakit mengacu pada struktur klaim BPJS Nasional:
//   Jantung & Stroke (Kardiovaskular) : ~48% total klaim katastrofik
//   Diabetes Melitus                   : ~37% total klaim katastrofik
//   Kesehatan Mental                   : ~15% total klaim katastrofik
// (Referensi: Data Sampel BPJS Kontekstual 2025, ICD-10 mapping)
// ============================================================
const REGION_PROFILES = {
  //                  dmB   menB  cardB  dmG  kmG  cardG  eld    budg  dominantDisease
  '6371': { dmBurden: 255, mentalBurden:  92, cardiacBurden: 320, dmGrowth: 20, kmGrowth: 17, cardiacGrowth: 18, elderlyPct: 12.1, budgetRatioPct: 27, dominantDisease: 'Diabetes Melitus dan Jantung'   },
  '6372': { dmBurden: 220, mentalBurden:  76, cardiacBurden: 270, dmGrowth: 18, kmGrowth: 14, cardiacGrowth: 16, elderlyPct: 11.8, budgetRatioPct: 24, dominantDisease: 'Diabetes Melitus dan Hipertensi' },
  '6303': { dmBurden: 122, mentalBurden:  42, cardiacBurden: 158, dmGrowth: 13, kmGrowth: 10, cardiacGrowth: 12, elderlyPct: 15.4, budgetRatioPct: 17, dominantDisease: 'Hipertensi dan Gagal Ginjal'     },
  '6304': { dmBurden: 108, mentalBurden:  40, cardiacBurden: 138, dmGrowth: 11, kmGrowth: 12, cardiacGrowth: 10, elderlyPct: 16.2, budgetRatioPct: 15, dominantDisease: 'Kesehatan Jiwa dan Diabetes'     },
  '6305': { dmBurden:  68, mentalBurden:  30, cardiacBurden:  88, dmGrowth:  7, kmGrowth:  9, cardiacGrowth:  7, elderlyPct: 18.5, budgetRatioPct: 11, dominantDisease: 'Hipertensi (Penduduk Menua)'     },
  '6306': { dmBurden:  70, mentalBurden:  32, cardiacBurden:  90, dmGrowth:  8, kmGrowth: 10, cardiacGrowth:  7, elderlyPct: 19.2, budgetRatioPct: 12, dominantDisease: 'Gagal Ginjal dan Jiwa'           },
  '6307': { dmBurden:  72, mentalBurden:  36, cardiacBurden:  86, dmGrowth:  9, kmGrowth: 11, cardiacGrowth:  8, elderlyPct: 17.8, budgetRatioPct: 13, dominantDisease: 'Hipertensi dan Stroke'           },
  '6308': { dmBurden:  62, mentalBurden:  34, cardiacBurden:  80, dmGrowth:  6, kmGrowth:  8, cardiacGrowth:  6, elderlyPct: 20.1, budgetRatioPct: 10, dominantDisease: 'Penyakit Degeneratif (Lansia)'   },
  '6311': { dmBurden:  56, mentalBurden:  26, cardiacBurden:  74, dmGrowth:  5, kmGrowth:  6, cardiacGrowth:  5, elderlyPct: 14.3, budgetRatioPct:  9, dominantDisease: 'Kondisi Terkendali'              },
  '6309': { dmBurden:  52, mentalBurden:  24, cardiacBurden:  72, dmGrowth:  4, kmGrowth:  5, cardiacGrowth:  4, elderlyPct:  8.7, budgetRatioPct:  8, dominantDisease: 'Terkendali (Fiskal Kuat)'        },
  '6310': { dmBurden: 104, mentalBurden:  37, cardiacBurden: 138, dmGrowth:  5, kmGrowth:  6, cardiacGrowth:  5, elderlyPct:  9.1, budgetRatioPct:  9, dominantDisease: 'Terkendali (Fiskal Kuat)'        },
  '6301': { dmBurden: 114, mentalBurden:  40, cardiacBurden: 148, dmGrowth:  7, kmGrowth:  7, cardiacGrowth:  6, elderlyPct: 10.5, budgetRatioPct: 11, dominantDisease: 'Diabetes dan Hipertensi'         },
  '6302': { dmBurden: 108, mentalBurden:  38, cardiacBurden: 140, dmGrowth:  6, kmGrowth:  7, cardiacGrowth:  6, elderlyPct:  9.8, budgetRatioPct: 10, dominantDisease: 'Kondisi Terkendali'              },
};

// ============================================================
// DATA HISTORIS BPJS KALSEL (Miliar Rp)
// Angka diselaraskan dengan jumlah per-wilayah di REGION_PROFILES
// Jantung & Stroke mendominasi sesuai laporan BPJS Nasional
// ============================================================
export const HISTORICAL_BASELINE = {
  dm:      { 2020: 850, 2021:  930, 2022: 1020, 2023: 1170, 2024: 1310, 2025: 1380 },
  mental:  { 2020: 265, 2021:  295, 2022:  330, 2023:  385, 2024:  430, 2025:  470 },
  cardiac: { 2020:1120, 2021: 1230, 2022: 1360, 2023: 1560, 2024: 1685, 2025: 1800 },
};

// ============================================================
// FUNGSI UTAMA GENERATOR DATA
// diseaseMode: 'overview' | 'dm' | 'mental' | 'cardiac'
// screeningBudgetIncrease: 0-50 (persen kenaikan anggaran skrining)
// ============================================================
export const generateDashboardData = (screeningBudgetIncrease = 0, diseaseMode = 'overview') => {
  const currentYear = new Date().getFullYear();

  // Setiap 10% kenaikan anggaran skrining mengurangi pertumbuhan kasus sebesar 4.2%
  const preventionFactor = screeningBudgetIncrease * 0.42;

  let totalBebanNextYear = 0;

  const regionsData = KALSEL_REGENCIES.map(r => {
    const p = REGION_PROFILES[r.id];

    // Tentukan laju pertumbuhan dan beban dasar sesuai mode penyakit
    let rawGrowth, baseBurden;
    if (diseaseMode === 'dm') {
      rawGrowth   = p.dmGrowth;
      baseBurden  = p.dmBurden;
    } else if (diseaseMode === 'mental') {
      rawGrowth   = p.kmGrowth;
      baseBurden  = p.mentalBurden;
    } else if (diseaseMode === 'cardiac') {
      rawGrowth   = p.cardiacGrowth;
      baseBurden  = p.cardiacBurden;
    } else {
      // Overview: rata-rata pertumbuhan, beban akumulatif semua penyakit
      rawGrowth   = (p.dmGrowth + p.kmGrowth + p.cardiacGrowth) / 3;
      baseBurden  = p.dmBurden + p.mentalBurden + p.cardiacBurden;
    }

    const actualGrowth    = Math.max(0, rawGrowth - preventionFactor);
    const estimatedBurden  = baseBurden * (1 + actualGrowth / 100);
    totalBebanNextYear    += estimatedBurden;

    // Klasifikasi risiko per wilayah:
    // Menggunakan BEBAN ABSOLUT per wilayah sebagai pembobot, bukan semata laju pertumbuhan.
    // Wilayah dianggap merah hanya jika beban absolutnya SEKALIGUS pertumbuhannya tinggi.
    const absoluteDangerMap = { dm: 200, mental: 65, cardiac: 250, overview: 500 };
    const absoluteWarnMap   = { dm:  80, mental: 28, cardiac: 100, overview: 200 };
    const growthDanger      = diseaseMode === 'mental' ? 18 : 14;  // Jiwa butuh pertumbuhan lebih tinggi untuk jadi Bahaya
    const growthWarn        = 5;

    let riskLevel = 'green';
    if      (actualGrowth > growthDanger && estimatedBurden > (absoluteDangerMap[diseaseMode] ?? 500)) riskLevel = 'red';
    else if (actualGrowth > growthDanger || estimatedBurden > (absoluteDangerMap[diseaseMode] ?? 500)) riskLevel = 'yellow';
    else if (actualGrowth >= growthWarn  || estimatedBurden > (absoluteWarnMap[diseaseMode]   ?? 200)) riskLevel = 'yellow';

    return {
      ...r,
      growth:          actualGrowth.toFixed(1),
      elderlyPercent:  p.elderlyPct,
      budgetRatio:     p.budgetRatioPct,
      riskLevel,
      dominantDisease: p.dominantDisease,
      estimatedBurden: estimatedBurden.toFixed(1),
    };
  });

  // Hitung baseline (tanpa intervensi) untuk mode yang sama
  const baselineBeban = KALSEL_REGENCIES.reduce((sum, r) => {
    const p = REGION_PROFILES[r.id];
    let rawG, baseB;
    if (diseaseMode === 'dm')      { rawG = p.dmGrowth;      baseB = p.dmBurden; }
    else if (diseaseMode === 'mental')  { rawG = p.kmGrowth;      baseB = p.mentalBurden; }
    else if (diseaseMode === 'cardiac') { rawG = p.cardiacGrowth; baseB = p.cardiacBurden; }
    else { rawG = (p.dmGrowth + p.kmGrowth + p.cardiacGrowth) / 3; baseB = p.dmBurden + p.mentalBurden + p.cardiacBurden; }
    return sum + baseB * (1 + rawG / 100);
  }, 0);

  // Referensi tahun sebelumnya (diselaraskan dengan data historis per mode)
  const prevYearMap = {
    overview: HISTORICAL_BASELINE.dm[2025] + HISTORICAL_BASELINE.mental[2025] + HISTORICAL_BASELINE.cardiac[2025],
    dm:       HISTORICAL_BASELINE.dm[2025],
    mental:   HISTORICAL_BASELINE.mental[2025],
    cardiac:  HISTORICAL_BASELINE.cardiac[2025],
  };
  const prevYearBeban    = prevYearMap[diseaseMode] ?? prevYearMap.overview;
  const costSpikePercent = ((totalBebanNextYear - prevYearBeban) / prevYearBeban) * 100;
  const savingsVsBaseline = Math.max(0, baselineBeban - totalBebanNextYear);

  // STATUS RISIKO KESELURUHAN (level daerah)
  // Menggunakan threshold berbeda per penyakit agar proporsional dengan beban absolutnya.
  // Logika: Bahaya hanya jika beban absolut BESAR sekaligus laju kenaikannya tinggi.
  // Ini mencegah Kesehatan Jiwa (beban kecil) tampil lebih bahaya dari Jantung (beban terbesar).
  const overallThresholds = {
    overview: { dangerSpike: 12, warnSpike: 5, dangerAbsolute: 3800, warnAbsolute: 3300 },
    dm:       { dangerSpike: 10, warnSpike: 5, dangerAbsolute: 1550, warnAbsolute: 1250 },
    mental:   { dangerSpike: 22, warnSpike: 10, dangerAbsolute: 750,  warnAbsolute:  530 },
    cardiac:  { dangerSpike:  8, warnSpike: 4, dangerAbsolute: 1900, warnAbsolute: 1650 },
  };
  const t = overallThresholds[diseaseMode] ?? overallThresholds.overview;

  let overallRisk = 'Safe';
  // Bahaya: spike tinggi DAN beban absolut sudah melampaui kapasitas fiskal
  if      (costSpikePercent > t.dangerSpike && totalBebanNextYear > t.dangerAbsolute) overallRisk = 'Danger';
  // Waspada: salah satu kondisi terpenuhi
  else if (costSpikePercent > t.warnSpike   || totalBebanNextYear > t.warnAbsolute)   overallRisk = 'Warning';

  // ============================================================
  // DATA GRAFIK PREDIKSI (2020-2030)
  // Titik awal disesuaikan per mode penyakit (bukan satu angka flat)
  // ============================================================
  const chartStartMap = {
    overview: HISTORICAL_BASELINE.dm[2020] + HISTORICAL_BASELINE.mental[2020] + HISTORICAL_BASELINE.cardiac[2020],
    dm:       HISTORICAL_BASELINE.dm[2020],
    mental:   HISTORICAL_BASELINE.mental[2020],
    cardiac:  HISTORICAL_BASELINE.cardiac[2020],
  };

  const chartData = [];
  let burden = chartStartMap[diseaseMode] || chartStartMap.overview;

  for (let yr = 2020; yr <= 2030; yr++) {
    if (yr <= currentYear) {
      // Gunakan angka historis aktual jika tersedia
      let realized;
      if (diseaseMode === 'dm')      realized = HISTORICAL_BASELINE.dm[yr]      ?? null;
      else if (diseaseMode === 'mental')  realized = HISTORICAL_BASELINE.mental[yr]  ?? null;
      else if (diseaseMode === 'cardiac') realized = HISTORICAL_BASELINE.cardiac[yr] ?? null;
      else realized = (HISTORICAL_BASELINE.dm[yr] ?? 0) + (HISTORICAL_BASELINE.mental[yr] ?? 0) + (HISTORICAL_BASELINE.cardiac[yr] ?? 0);

      if (realized) burden = realized;
      chartData.push({ year: yr.toString(), realized: burden, predicted: null, lowerBound: null, upperBound: null });
    } else {
      // Proyeksi masa depan dengan simulasi intervensi
      const futureGrowth = Math.max(0.015, 0.13 - (preventionFactor / 100) * (yr - currentYear));
      burden = burden * (1 + futureGrowth);
      chartData.push({
        year:       yr.toString(),
        realized:   null,
        predicted:  +burden.toFixed(1),
        lowerBound: +(burden * 0.88).toFixed(1),
        upperBound: +(burden * 1.12).toFixed(1),
      });
    }
  }

  // Sambungkan titik historis terakhir ke garis prediksi
  const curData = chartData.find(d => d.year === currentYear.toString());
  if (curData) {
    curData.predicted  = curData.realized;
    curData.lowerBound = curData.realized;
    curData.upperBound = curData.realized;
  }

  // ============================================================
  // DATA GRAFIK PERBANDINGAN ANTAR PENYAKIT (2021-2025)
  // ============================================================
  const diseaseBreakdown = [2021, 2022, 2023, 2024, 2025].map(y => ({
    year:              y.toString(),
    'Diabetes Melitus': HISTORICAL_BASELINE.dm[y]      ?? 0,
    'Kesehatan Jiwa':   HISTORICAL_BASELINE.mental[y]  ?? 0,
    'Jantung dan Stroke': HISTORICAL_BASELINE.cardiac[y] ?? 0,
  }));

  // ============================================================
  // TEKS INSIGHT KEBIJAKAN (per mode penyakit & level intervensi)
  // ============================================================
  const diseaseName = {
    overview: 'seluruh penyakit katastrofik',
    dm:       'Diabetes Melitus',
    mental:   'Kesehatan Jiwa',
    cardiac:  'Jantung dan Stroke',
  }[diseaseMode];

  let aiInsight;
  if (screeningBudgetIncrease === 0) {
    aiInsight = `Tanpa penambahan anggaran pencegahan, klaim layanan rawat inap untuk ${diseaseName} diproyeksikan terus naik dan menekan kemampuan keuangan daerah (APBD) Kalsel menjelang 2027. Banjarmasin dan Banjarbaru berada di zona paling berisiko.`;
  } else if (screeningBudgetIncrease <= 20) {
    aiInsight = `Kenaikan anggaran skrining sebesar ${screeningBudgetIncrease}% mulai memperlambat pertumbuhan kasus ${diseaseName}. Perkiraan penghematan untuk APBD Kalsel: sekitar Rp ${savingsVsBaseline.toFixed(0)} Miliar dibanding jika tidak ada intervensi sama sekali.`;
  } else if (screeningBudgetIncrease <= 40) {
    aiInsight = `Dengan kenaikan ${screeningBudgetIncrease}%, investasi pada pemeriksaan dini ${diseaseName} mulai berdampak signifikan. Total penghematan yang diproyeksikan mencapai Rp ${savingsVsBaseline.toFixed(0)} Miliar, dan beberapa wilayah merah sudah mulai bergeser ke zona kuning.`;
  } else {
    aiInsight = `Dengan alokasi penuh ${screeningBudgetIncrease}% untuk skrining ${diseaseName}, seluruh kabupaten/kota Kalsel diproyeksikan bisa masuk zona aman. Total penghematan kumulatif diperkirakan mencapai Rp ${savingsVsBaseline.toFixed(0)} Miliar dalam 3 tahun ke depan.`;
  }

  return {
    regionsData,
    totalBebanNextYear,
    costSpikePercent,
    overallRisk,
    savingsVsBaseline,
    chartData,
    diseaseBreakdown,
    aiInsight,
    diseaseMode,
  };
};
