import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import KPICards from './components/KPICards';
import PredictiveChart from './components/PredictiveChart';
import PolicySlider from './components/PolicySlider';
import KalselHeatmap from './components/KalselHeatmap';
import DiseaseBreakdownChart from './components/DiseaseBreakdownChart';
import MethodologySection from './components/MethodologySection';
import { generateDashboardData } from './utils/dataGenerators';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldAlert, Database } from 'lucide-react';

// ─── Loading Splash Screen ────────────────────────────────────────────────────
const LoadingScreen = ({ onDone }) => {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center gap-6"
    >
      <div className="fixed top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1,   opacity: 1 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="bg-gradient-to-br from-blue-500 to-blue-700 p-5 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.5)]"
      >
        <ShieldAlert size={44} className="text-white" />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
        <h1 className="text-3xl font-heading font-black text-white">Kalsel Policy Simulator</h1>
        <p className="text-blue-400 text-sm font-bold tracking-widest uppercase mt-1">Satria Data SEC Edition</p>
        <p className="text-slate-500 text-xs mt-2 font-semibold">Oleh Tim Corion</p>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="flex items-center gap-2 text-slate-500 text-xs">
        <Database size={12} className="animate-pulse" />
        <span>Memuat data BPJS & model prediksi...</span>
      </motion.div>
      {/* Progress bar */}
      <motion.div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden mt-2">
        <motion.div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
          initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: 'easeOut' }} />
      </motion.div>
    </motion.div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
function App() {
  const [loading, setLoading]         = useState(true);
  const [diseaseMode, setDiseaseMode] = useState('overview');
  const [budgetIncrease, setBudget]   = useState(0);

  const data = useMemo(() => generateDashboardData(budgetIncrease, diseaseMode), [budgetIncrease, diseaseMode]);

  return (
    <>
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen w-full bg-slate-950 text-slate-100 overflow-x-hidden font-sans selection:bg-blue-600 selection:text-white">
        {/* Ambient Lights */}
        <div className="fixed top-[-15%] left-[-5%]  w-[45%] h-[45%] rounded-full bg-blue-600/10  blur-[130px] pointer-events-none z-0" />
        <div className="fixed bottom-[-20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-cyan-600/8 blur-[130px] pointer-events-none z-0" />

        {/* Sticky Navbar */}
        <Navbar activeMode={diseaseMode} onModeChange={setDiseaseMode} />

        {/* Main Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-8 max-w-7xl">

          {/* Page Hero */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="mb-8">
            <p className="text-slate-400 text-base max-w-3xl leading-relaxed">
              Dibuat oleh <strong className="text-blue-400">Tim Corion</strong>. Sistem prediksi berbasis data BPJS untuk mensimulasikan dampak kebijakan pencegahan dini terhadap beban penyakit berat (<strong className="text-slate-200">Diabetes, Gangguan Jiwa, Jantung dan Stroke</strong>) di Provinsi Kalimantan Selatan, 2026 hingga 2030.
            </p>
          </motion.div>

          {/* A — KPI Cards */}
          <KPICards
            totalBeban={data.totalBebanNextYear}
            costSpike={data.costSpikePercent}
            riskStatus={data.overallRisk}
            savingsVsBaseline={data.savingsVsBaseline}
            screeningBudget={budgetIncrease}
          />

          {/* B — Chart + Slider + Insight (3-column grid) */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              <PredictiveChart data={data.chartData} />
            </div>
            <div className="xl:col-span-1 flex flex-col gap-5">
              <PolicySlider value={budgetIncrease} onChange={setBudget} />

              {/* AI Insight Panel */}
              <motion.div
                key={budgetIncrease}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex-1 bg-gradient-to-br from-blue-900/30 to-slate-900/70 backdrop-blur-xl border border-blue-500/25 p-5 rounded-2xl relative overflow-hidden"
              >
                <div className="absolute -right-5 -top-5 text-blue-500/8 pointer-events-none">
                  <Sparkles size={110} />
                </div>
                <div className="flex items-center gap-2 mb-3 relative z-10">
                  <Sparkles size={16} className="text-blue-400" />
                  <span className="text-[11px] font-bold text-blue-300 uppercase tracking-widest">SEC Policy Insight</span>
                </div>
                <p className="text-slate-200 text-sm leading-relaxed relative z-10">{data.aiInsight}</p>
              </motion.div>
            </div>
          </div>

          {/* C — Disease Breakdown Chart */}
          <div className="mb-8">
            <DiseaseBreakdownChart data={data.diseaseBreakdown} diseaseMode={diseaseMode} />
          </div>

          {/* D — Heatmap */}
          <div className="mb-8">
            <KalselHeatmap regionsData={data.regionsData} diseaseMode={diseaseMode} />
          </div>

          {/* E — Methodology */}
          <div className="mb-8">
            <MethodologySection />
          </div>

          {/* Footer */}
          <footer className="border-t border-slate-800 pt-6 pb-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  <span className="text-blue-400 font-bold">Kalsel Policy Simulator</span>{' by '}
                  <span className="text-slate-300 font-semibold">Tim Corion</span>{' | '}
                  <span>Satria Data SEC 2026</span>
                </p>
                <p className="text-slate-600 text-xs mt-1">
                  Sumber Data: BPJS Kesehatan · BPS Kalsel · Dinkes Prov. Kalsel · Kemenkes RI
                </p>
              </div>
              <div className="text-slate-600 text-xs text-right">
                <p>Data estimasi berbasis sampel untuk simulasi kebijakan Satria Data SEC.</p>
                <p className="mt-0.5">© 2026 Tim Corion. Hak Cipta Dilindungi.</p>
              </div>
            </div>
          </footer>

        </div>
      </div>
    </>
  );
}

export default App;
