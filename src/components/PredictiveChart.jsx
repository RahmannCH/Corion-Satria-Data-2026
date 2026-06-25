import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-xl border border-blue-500/30 p-4 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
        <p className="text-slate-300 font-bold mb-3 border-b border-slate-700 pb-2">Tahun {label}</p>
        {payload.map((entry, index) => {
          if (entry.dataKey === 'lowerBound' || entry.dataKey === 'upperBound') return null;
          return (
            <div key={index} className="flex items-center justify-between gap-6 text-sm mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color, boxShadow: `0 0 8px ${entry.color}` }}></div>
                <span className="text-slate-300 font-medium">{entry.name}:</span>
              </div>
              <span className="font-bold text-white tracking-wide">Rp {entry.value} M</span>
            </div>
          );
        })}
        {payload.find(p => p.dataKey === 'predicted') && payload.find(p => p.dataKey === 'lowerBound') && (
          <div className="text-xs text-blue-300 mt-3 bg-blue-900/20 p-2 rounded-lg border border-blue-800/50">
            <span className="block mb-1 opacity-80">Rentang Akurasi Model (CI):</span>
            <span className="font-mono text-[11px]">Rp {payload.find(p => p.dataKey === 'lowerBound').value}M hingga Rp {payload.find(p => p.dataKey === 'upperBound').value}M</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

const PredictiveChart = ({ data }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-6 rounded-2xl shadow-xl w-full h-[500px] flex flex-col"
    >
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="text-xl font-heading font-bold text-slate-100">
            Proyeksi Beban Klaim BPJS Kalsel (2020–2030)
          </h3>
          <p className="text-slate-400 text-sm mt-1.5 max-w-2xl">
            Garis <strong className="text-emerald-400">hijau solid</strong> = data klaim aktual masa lalu. Garis{' '}
            <strong className="text-blue-400">biru putus-putus</strong> = prediksi model ke depan. Area bayangan = rentang kepercayaan akurasi prediksi (±12%).
          </p>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis dataKey="year" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} dy={10} />
            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(value) => `${value}M`} dx={-10} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Legend wrapperStyle={{ paddingTop: '25px' }} iconType="circle" />
            
            {/* Confidence Interval Area */}
            <Area 
              type="monotone" 
              dataKey="upperBound" 
              stroke="none" 
              fill="url(#colorPredicted)" 
              activeDot={false}
              legendType="none"
              tooltipType="none"
              isAnimationActive={true}
            />
            <Area 
              type="monotone" 
              dataKey="lowerBound" 
              stroke="none" 
              fill="#0f172a" 
              activeDot={false}
              legendType="none"
              tooltipType="none"
            />

            {/* Realized Data (Solid Line) */}
            <Line 
              type="monotone" 
              dataKey="realized" 
              name="Data Historis (Realisasi)" 
              stroke="#10b981" 
              strokeWidth={3} 
              dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }} 
              activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2, fill: '#fff' }} 
              connectNulls
              isAnimationActive={false}
            />

            {/* Predicted Data (Dashed Line) */}
            <Line 
              type="monotone" 
              dataKey="predicted" 
              name="Prediksi Model (Simulasi)" 
              stroke="#3b82f6" 
              strokeWidth={3} 
              strokeDasharray="6 6"
              dot={{ r: 4, strokeWidth: 2, fill: '#0f172a' }} 
              activeDot={{ r: 8, stroke: '#3b82f6', strokeWidth: 2, fill: '#fff' }} 
              connectNulls
              animationDuration={800}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default PredictiveChart;
