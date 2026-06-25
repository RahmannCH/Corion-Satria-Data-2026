import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, Tooltip as LeafletTooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Activity, X, ChevronRight } from 'lucide-react';

const MapController = ({ center }) => {
  const map = useMap();
  useEffect(() => { map.setView(center, 7); }, [center, map]);
  return null;
};

const getRiskColor  = l => l === 'red' ? '#ef4444' : l === 'yellow' ? '#f59e0b' : '#10b981';
const getRiskLabel  = l => l === 'red' ? 'Tinggi (Bahaya)' : l === 'yellow' ? 'Sedang (Waspada)' : 'Rendah (Aman)';
const getRiskBadge  = l => l === 'red'
  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
  : l === 'yellow'
  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';

const KalselHeatmap = ({ regionsData, diseaseMode }) => {
  const kalselCenter = [-2.85, 115.2];
  const [selected, setSelected] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl w-full flex flex-col relative z-10"
    >
      {/* Header */}
      <div className="mb-5 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h3 className="text-xl font-heading font-bold text-slate-100 flex items-center gap-2">
            <MapPin className="text-blue-500" size={22} /> Peta Hotspot Beban Katastropik Kalsel
          </h3>
          <p className="text-slate-400 text-sm mt-1.5">
            Klik kabupaten/kota untuk melihat detail profil risiko. Ukuran lingkaran merepresentasikan beban fiskal estimasi.
          </p>
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-xs font-semibold bg-slate-800/80 px-4 py-2.5 rounded-lg border border-slate-700">
          {[['bg-red-500',     '#ef4444', 'Defisit Fiskal'],
            ['bg-amber-500',  '#f59e0b', 'Rawan Lonjakan'],
            ['bg-emerald-500','#10b981', 'Terkendali']].map(([cls, hex, label]) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: hex, boxShadow: `0 0 7px ${hex}` }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Map + Side Drawer */}
      <div className="flex gap-4 h-[520px]">
        {/* Map */}
        <div className={`flex-1 rounded-xl overflow-hidden border border-slate-700 shadow-inner relative z-0 transition-all duration-300 ${selected ? 'md:flex-[2]' : ''}`}>
          <MapContainer center={kalselCenter} zoom={7} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
            <MapController center={kalselCenter} />
            <TileLayer attribution='&copy; <a href="https://carto.com/">CARTO</a>' url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            {regionsData.map(region => (
              <CircleMarker
                key={region.id}
                center={[region.lat, region.lng]}
                pathOptions={{
                  color: getRiskColor(region.riskLevel),
                  fillColor: getRiskColor(region.riskLevel),
                  fillOpacity: selected?.id === region.id ? 0.9 : 0.55,
                  weight: selected?.id === region.id ? 3 : 2,
                }}
                radius={region.type === 'urban' ? 22 : region.type === 'suburban' ? 16 : 12}
                eventHandlers={{ click: () => setSelected(region) }}
              >
                <LeafletTooltip permanent direction="top" offset={[0, -8]}
                  className="bg-transparent border-0 shadow-none text-[10px] font-bold text-white drop-shadow-lg">
                  {region.name.replace('Kab. ', '').replace('Kota ', '')}
                </LeafletTooltip>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>

        {/* Side Drawer */}
        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 40, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 'auto' }}
              exit={{ opacity: 0, x: 40, width: 0 }}
              transition={{ duration: 0.35 }}
              className="hidden md:flex flex-col bg-slate-800/90 backdrop-blur-xl border border-slate-700 rounded-xl shadow-2xl overflow-hidden"
              style={{ minWidth: '260px', maxWidth: '280px' }}
            >
              {/* Drawer Header */}
              <div className="p-4 border-b border-slate-700 flex items-start justify-between gap-2"
                style={{ backgroundColor: `${getRiskColor(selected.riskLevel)}18` }}>
                <div>
                  <p className="text-slate-400 text-xs font-medium mb-0.5">Profil Risiko</p>
                  <h4 className="font-bold text-white text-base leading-tight">{selected.name}</h4>
                  <span className={`mt-2 inline-block text-[11px] font-bold px-2 py-0.5 rounded ${getRiskBadge(selected.riskLevel)}`}>
                    {getRiskLabel(selected.riskLevel)}
                  </span>
                </div>
                <button onClick={() => setSelected(null)} className="text-slate-500 hover:text-white transition-colors cursor-pointer flex-shrink-0">
                  <X size={16} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="p-4 flex flex-col gap-3 flex-1 overflow-y-auto text-sm">
                {(!diseaseMode || diseaseMode === 'overview') && (
                  <div>
                    <p className="text-slate-500 text-[11px] mb-1 flex items-center gap-1"><Activity size={11}/> Penyakit Dominan</p>
                    <p className="text-blue-300 font-semibold">{selected.dominantDisease}</p>
                  </div>
                )}
                {[
                  ['Pertumbuhan Kasus',    `${selected.growth}%`,          selected.riskLevel === 'red' ? 'text-red-400' : 'text-white'],
                  ['Populasi Lansia (BPS)',`${selected.elderlyPercent}%`,  'text-white'],
                  ['Rasio Kuratif APBD',  `${selected.budgetRatio}%`,     'text-white'],
                ].map(([label, val, cls]) => (
                  <div key={label} className="flex justify-between items-center border-b border-slate-700/50 pb-2">
                    <span className="text-slate-400 text-xs">{label}</span>
                    <span className={`font-bold ${cls}`}>{val}</span>
                  </div>
                ))}
                <div className="mt-2 p-3 rounded-lg border border-red-500/20 bg-red-900/10">
                  <p className="text-slate-400 text-[11px] mb-1">Estimasi Beban Fiskal (2027)</p>
                  <p className={`font-black text-2xl ${selected.riskLevel === 'red' ? 'text-red-400' : 'text-white'}`}>
                    Rp {selected.estimatedBurden} M
                  </p>
                </div>
                <div className="p-3 rounded-lg border border-slate-700 bg-slate-900/50">
                  <p className="text-slate-500 text-[11px] mb-1">Klasifikasi Wilayah</p>
                  <p className="text-blue-300 font-semibold capitalize">{selected.type}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default KalselHeatmap;
