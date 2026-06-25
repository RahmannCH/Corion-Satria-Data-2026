import React, { useState } from 'react';
import { SlidersHorizontal, Zap, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

// Jargon-free preset labels with clear definitions
const PRESETS = [
  {
    label: 'Tanpa Perubahan',
    sublabel: 'Kondisi saat ini (0%)',
    value: 0,
    color: 'text-slate-300 border-slate-700 hover:border-slate-500',
  },
  {
    label: 'Intervensi Sedang',
    sublabel: 'Tambah anggaran 20%',
    value: 20,
    color: 'text-amber-400 border-amber-700 hover:border-amber-500',
  },
  {
    label: 'Intervensi Penuh',
    sublabel: 'Tambah anggaran 50%',
    value: 50,
    color: 'text-emerald-400 border-emerald-700 hover:border-emerald-500',
  },
];

const PolicySlider = ({ value, onChange }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-slate-900/80 backdrop-blur-xl border border-blue-500/30 p-6 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.10)] flex flex-col relative overflow-hidden"
    >
      <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center gap-3 mb-3 relative z-10">
        <div className="p-2.5 bg-blue-500/20 rounded-xl text-blue-400 border border-blue-500/30">
          <SlidersHorizontal size={22} />
        </div>
        <div>
          <h3 className="text-lg font-heading font-bold text-slate-50">Simulasi Kebijakan</h3>
          <p className="text-[10px] text-blue-400 font-bold tracking-widest uppercase">Apa yang terjadi jika…?</p>
        </div>
        {value > 0 && (
          <button
            onClick={() => onChange(0)}
            title="Kembalikan ke kondisi awal"
            className="ml-auto flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 border border-slate-700 hover:border-slate-500 px-2 py-1 rounded-lg transition-all cursor-pointer"
          >
            <RotateCcw size={11} /> Reset
          </button>
        )}
      </div>

      {/* Plain-language explanation */}
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3.5 mb-5 relative z-10">
        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-blue-300">Pertanyaan kunci:</strong> Jika Pemprov Kalsel meningkatkan
          anggaran <strong className="text-slate-100">skrining dini</strong> (pemeriksaan awal sebelum
          penyakit parah), berapa banyak uang APBD yang bisa dihemat dalam 3–5 tahun ke depan?
        </p>
      </div>

      {/* Preset Scenario Buttons */}
      <div className="flex flex-col gap-2 mb-5 relative z-10">
        <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">Pilih Skenario Kebijakan:</p>
        {PRESETS.map(p => (
          <button
            key={p.value}
            onClick={() => onChange(p.value)}
            className={`flex items-center justify-between text-sm font-bold py-2.5 px-4 rounded-xl border transition-all cursor-pointer ${p.color} ${
              value === p.value ? 'bg-slate-800 ring-1 ring-current' : 'bg-transparent hover:bg-slate-800/50'
            }`}
          >
            <span>{p.label}</span>
            <span className="text-[11px] font-normal opacity-70">{p.sublabel}</span>
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="relative z-10 mb-2">
        <div className="flex justify-between items-end mb-3">
          <label className="text-sm font-semibold text-slate-300 flex items-center gap-1.5">
            <Zap size={13} className="text-blue-400" />
            Atau atur manual:
          </label>
          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            +{value}%
          </span>
        </div>

        <div className="relative w-full h-5 bg-slate-800/80 rounded-full border border-slate-700 shadow-inner overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-300 bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.5)]"
            style={{ width: `${value * 2}%` }}
          />
          <input
            type="range" min="0" max="50" step="1" value={value}
            onChange={e => onChange(+e.target.value)}
            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
          <span>0% : Tidak ada tambahan anggaran</span>
          <span>50% : Tambah anggaran penuh</span>
        </div>
      </div>
    </motion.div>
  );
};

export default PolicySlider;
