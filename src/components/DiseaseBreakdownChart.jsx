import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts';
import { motion } from 'framer-motion';
import { BarChart2 } from 'lucide-react';

const COLORS = {
  'Diabetes Melitus': '#3b82f6',
  'Kesehatan Jiwa':  '#a855f7',
  'Jantung dan Stroke':  '#ef4444',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900/95 backdrop-blur-xl border border-blue-500/30 p-4 rounded-xl shadow-2xl">
      <p className="text-slate-300 font-bold mb-3 border-b border-slate-700 pb-2">Tahun {label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-8 text-sm mb-1.5">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.fill, boxShadow: `0 0 6px ${entry.fill}` }} />
            <span className="text-slate-300">{entry.dataKey}:</span>
          </div>
          <span className="font-bold text-white">Rp {entry.value} M</span>
        </div>
      ))}
    </div>
  );
};

const DiseaseBreakdownChart = ({ data, diseaseMode }) => {
  let keysToShow = Object.keys(COLORS);
  let title = "Perbandingan Beban Penyakit (2021–2025)";
  let subtitle = "Klaster penyakit yang paling menyedot klaim BPJS (FKRTL) di Kalimantan Selatan. Sumber: Data Sampel BPJS Kontekstual Edisi 2025.";

  if (diseaseMode === 'dm') {
    keysToShow = ['Diabetes Melitus'];
    title = "Historis Beban Diabetes Melitus (2021–2025)";
    subtitle = "Tren biaya klaim BPJS untuk penanganan Diabetes Melitus di Kalimantan Selatan lima tahun terakhir.";
  } else if (diseaseMode === 'mental') {
    keysToShow = ['Kesehatan Jiwa'];
    title = "Historis Beban Kesehatan Jiwa (2021–2025)";
    subtitle = "Tren biaya klaim BPJS untuk penanganan Kesehatan Jiwa di Kalimantan Selatan lima tahun terakhir.";
  } else if (diseaseMode === 'cardiac') {
    keysToShow = ['Jantung dan Stroke'];
    title = "Historis Beban Jantung dan Stroke (2021–2025)";
    subtitle = "Tren biaya klaim BPJS untuk penanganan Jantung dan Stroke di Kalimantan Selatan lima tahun terakhir.";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl w-full h-[380px] flex flex-col"
    >
      <div className="mb-5 flex items-start gap-3">
        <div className="p-2.5 bg-blue-500/15 rounded-xl text-blue-400 border border-blue-500/20 flex-shrink-0">
          <BarChart2 size={20} />
        </div>
        <div>
          <h3 className="text-lg font-heading font-bold text-slate-100">{title}</h3>
          <p className="text-slate-400 text-xs mt-1">{subtitle}</p>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} dy={8} />
            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}M`} dx={-5} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
            {keysToShow.map(key => (
              <Bar key={key} dataKey={key} fill={COLORS[key]} radius={[4, 4, 0, 0]} maxBarSize={diseaseMode === 'overview' ? 30 : 60}
                style={{ filter: `drop-shadow(0 0 6px ${COLORS[key]}60)` }} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default DiseaseBreakdownChart;
