import React, { useEffect, useRef } from 'react';
import { TrendingUp, TrendingDown, AlertTriangle, ShieldCheck, Activity, PiggyBank, Info } from 'lucide-react';
import { motion, animate } from 'framer-motion';

// ─── Animated number hook ────────────────────────────────────────────────────
function useAnimatedNumber(value, formatter) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prevVal = parseFloat(node.dataset.val) || 0;
    node.dataset.val = value;
    const controls = animate(prevVal, value, {
      duration: 0.85,
      ease: 'easeOut',
      onUpdate(latest) { node.textContent = formatter(latest); },
    });
    return () => controls.stop();
  }, [value, formatter]);
  return ref;
}

// ─── Tooltip helper ──────────────────────────────────────────────────────────
const Tooltip = ({ text }) => (
  <span className="group relative inline-block cursor-help ml-1">
    <Info size={13} className="text-slate-600 hover:text-slate-400 transition-colors" />
    <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-52 bg-slate-800 border border-slate-700 text-slate-300 text-[11px] leading-relaxed p-2.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity z-50">
      {text}
    </span>
  </span>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const KPICards = ({ totalBeban, costSpike, riskStatus, savingsVsBaseline, screeningBudget }) => {
  const fmtBurden  = v => `Rp ${v.toFixed(1)} M`;
  const fmtSpike   = v => `${Math.abs(v).toFixed(1)}%`;
  const fmtSavings = v => `Rp ${v.toFixed(0)} M`;

  const burdenRef  = useAnimatedNumber(totalBeban, fmtBurden);
  const spikeRef   = useAnimatedNumber(Math.abs(costSpike), fmtSpike);
  const savingsRef = useAnimatedNumber(savingsVsBaseline, fmtSavings);

  const getRisk = (s) => {
    switch (s) {
      case 'Danger':  return { color: 'text-red-400',     bg: 'bg-red-500/10',     border: 'border-red-500/30',     icon: AlertTriangle, label: 'Bahaya',  sub: 'Beban keuangan kritis, segera diprioritaskan'   };
      case 'Warning': return { color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/30',   icon: Activity,      label: 'Waspada', sub: 'Anggaran rawan melonjak, perlu diantisipasi'  };
      default:        return { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', icon: ShieldCheck,   label: 'Aman',    sub: 'Keuangan daerah masih dalam kendali yang baik' };
    }
  };

  const risk      = getRisk(riskStatus);
  const spikeUp   = costSpike > 0;
  const hasSaving = screeningBudget > 0;
  const cardBase  = 'bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col gap-3 relative overflow-hidden';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

      {/* Card 1 — Total Beban */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        className={cardBase}>
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />
        <div className="flex items-center gap-1">
          <p className="text-slate-400 text-sm font-medium">Total Prediksi Biaya</p>
          <Tooltip text="Total estimasi tagihan klaim kepada BPJS dari seluruh rumah sakit dan puskesmas di Kalimantan Selatan tahun 2027." />
        </div>
        <span ref={burdenRef} className="text-3xl xl:text-4xl font-heading font-black text-white leading-none">{fmtBurden(totalBeban)}</span>
        <p className="text-slate-500 text-xs">Miliar Rupiah, proyeksi beban APBD 2027</p>
      </motion.div>

      {/* Card 2 — Lonjakan */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.1 }}
        className={cardBase}>
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-500/5 rounded-full blur-2xl" />
        <div className="flex items-center gap-1">
          <p className="text-slate-400 text-sm font-medium">Kenaikan Biaya</p>
          <Tooltip text="Persentase peningkatan total klaim dibandingkan tahun sebelumnya. Angka positif berarti biaya makin membengkak." />
        </div>
        <div className="flex items-end gap-3">
          <span ref={spikeRef} className={`text-3xl xl:text-4xl font-heading font-black leading-none ${spikeUp ? 'text-red-400' : 'text-emerald-400'}`}>{fmtSpike(costSpike)}</span>
          <div className={`flex items-center gap-1 pb-1 text-sm font-bold ${spikeUp ? 'text-red-400' : 'text-emerald-400'}`}>
            {spikeUp ? <TrendingUp size={16}/> : <TrendingDown size={16}/>}
            <span>{spikeUp ? 'Naik' : 'Turun'}</span>
          </div>
        </div>
        <p className="text-slate-500 text-xs">Dibandingkan anggaran tahun sebelumnya</p>
      </motion.div>

      {/* Card 3 — Status Risiko */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.2 }}
        className={`${cardBase} border ${risk.border}`}>
        <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl ${risk.bg}`} />
        <div className="flex items-center gap-1">
          <p className="text-slate-400 text-sm font-medium">Status Keuangan Daerah</p>
          <Tooltip text="Kondisi kemampuan APBD Kalsel menanggung beban penyakit katastropik. Merah = kewalahan, Kuning = perlu waspada, Hijau = masih aman." />
        </div>
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-xl ${risk.bg} ${risk.color} border ${risk.border} flex-shrink-0`}>
            <risk.icon size={26} />
          </div>
          <div>
            <p className={`text-2xl font-heading font-black leading-none ${risk.color}`}>{risk.label}</p>
            <p className="text-slate-500 text-[11px] mt-1 leading-tight">{risk.sub}</p>
          </div>
        </div>
      </motion.div>

      {/* Card 4 — Penghematan */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay:0.3 }}
        className={`${cardBase} ${hasSaving ? 'border-emerald-500/30' : 'border-slate-800'}`}>
        <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl" />
        <div className="flex items-center gap-1">
          <PiggyBank size={14} className={hasSaving ? 'text-emerald-400' : 'text-slate-600'} />
          <p className={`text-sm font-medium ${hasSaving ? 'text-emerald-300' : 'text-slate-500'}`}>Potensi Penghematan APBD</p>
          <Tooltip text="Perkiraan uang yang bisa dihemat jika anggaran pencegahan dini dinaikkan, dibandingkan dengan tidak melakukan apa-apa." />
        </div>
        {hasSaving ? (
          <>
            <span ref={savingsRef} className="text-3xl xl:text-4xl font-heading font-black text-emerald-400 leading-none">{fmtSavings(savingsVsBaseline)}</span>
            <p className="text-emerald-600 text-xs">Dibanding jika tidak ada intervensi sama sekali</p>
          </>
        ) : (
          <>
            <span className="text-3xl font-heading font-black text-slate-600 leading-none">N/A</span>
            <p className="text-slate-600 text-xs">Geser simulasi kebijakan di atas untuk melihat dampaknya</p>
          </>
        )}
      </motion.div>

    </div>
  );
};

export default KPICards;
