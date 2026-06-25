import React from 'react';
import { ShieldAlert, Activity, Brain, Heart, LayoutDashboard, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const TABS = [
  { id: 'overview', label: 'Semua Penyakit',   icon: LayoutDashboard, desc: 'Ringkasan seluruh penyakit katastropik' },
  { id: 'dm',       label: 'Diabetes',          icon: Activity,        desc: 'Penyakit gula darah (Diabetes Melitus)'  },
  { id: 'mental',   label: 'Kesehatan Jiwa',   icon: Brain,           desc: 'Gangguan kesehatan mental & kejiwaan'    },
  { id: 'cardiac',  label: 'Jantung & Stroke',  icon: Heart,           desc: 'Penyakit kardiovaskular & pembuluh darah'},
];

const Navbar = ({ activeMode, onModeChange }) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full bg-slate-950/85 backdrop-blur-2xl border-b border-slate-800/80 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Brand + Team */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-2 rounded-lg shadow-[0_0_12px_rgba(59,130,246,0.5)]">
              <ShieldAlert size={20} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-heading font-bold text-base leading-tight">Kalsel Policy Simulator</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-blue-400 text-[10px] font-bold tracking-widest uppercase">Satria Data SEC</span>
                <span className="text-slate-600 text-[10px]">·</span>
                <span className="flex items-center gap-1 text-slate-400 text-[10px] font-semibold">
                  <Users size={9} /> Tim Corion
                </span>
              </div>
            </div>
          </div>

          {/* Disease Tabs */}
          <div className="flex items-center gap-1 bg-slate-900/60 border border-slate-800 rounded-xl p-1 overflow-x-auto">
            {TABS.map(tab => {
              const Icon = tab.icon;
              const isActive = activeMode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onModeChange(tab.id)}
                  title={tab.desc}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(59,130,246,0.4)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <Icon size={13} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Live Status */}
          <div className="flex items-center gap-2 bg-slate-900/60 border border-emerald-800/50 px-3 py-1.5 rounded-full flex-shrink-0">
            <div className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </div>
            <span className="text-xs font-semibold text-emerald-300 hidden sm:inline">Data BPJS Aktif</span>
          </div>

        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
