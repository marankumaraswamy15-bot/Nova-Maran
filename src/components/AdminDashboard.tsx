import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar, 
  Sparkles, 
  ShieldAlert,
  Database
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    donations, 
    tasks, 
    disasterMode 
  } = useApp();

  // Selected chart tooltip index state
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Custom mock data for our Area Chart (Metric: Food Rescued in Kg over 6 days)
  const chartData = [
    { day: 'Mon', rescued: 420, carbon: 756 },
    { day: 'Tue', rescued: 580, carbon: 1044 },
    { day: 'Wed', rescued: 690, carbon: 1242 },
    { day: 'Thu', rescued: 820, carbon: 1476 },
    { day: 'Fri', rescued: 950, carbon: 1710 },
    { day: 'Sat', rescued: 1250, carbon: 2250 },
  ];

  // SVG Chart math parameters
  const chartWidth = 500;
  const chartHeight = 150;
  const padding = 20;
  const maxVal = 1400;

  // Map data to SVG coordinates
  const points = chartData.map((d, index) => {
    const x = padding + (index * (chartWidth - padding * 2)) / (chartData.length - 1);
    const y = chartHeight - padding - (d.rescued * (chartHeight - padding * 2)) / maxVal;
    return { x, y, ...d };
  });

  // SVG Path string helper
  const areaPath = points.length > 0 
    ? `${points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z`
    : '';

  const strokePath = points.length > 0 
    ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
    : '';

  // Get total stats
  const totalRescued = donations.reduce((acc, d) => acc + d.quantity, 0) + 2450; // Add base mock stats
  const totalCarbon = (totalRescued * 1.8).toFixed(0);
  const activeVolunteersCount = tasks.filter(t => t.status === 'transit').length + 8;
  const matchRatePercent = donations.length > 0 
    ? Math.round((donations.filter(d => d.status === 'delivered' || d.status === 'transit').length / donations.length) * 100)
    : 85;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Dynamic Alert Banner in Disaster Mode */}
      {disasterMode && (
        <div className="p-4 rounded-2xl bg-red-950/60 border border-red-500/35 text-left flex items-start gap-3 animate-emergency-alert">
          <ShieldAlert className="w-5.5 h-5.5 text-red-500 shrink-0 mt-0.5 animate-bounce" />
          <div>
            <h4 className="text-xs font-bold font-mono text-red-400 uppercase tracking-widest leading-none">Emergency Operations Priority Active</h4>
            <p className="text-xs text-red-200 mt-1 leading-relaxed font-sans">
              Critical water and medical logistics are currently prioritized across Sector 4 and Eastside networks. Automated dispatch modules are assigning vehicles with active thermal cooling arrays to food routes.
            </p>
          </div>
        </div>
      )}

      {/* Numerical Stats overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`p-5 rounded-2xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <span className="block text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-2">Rescued (MT)</span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black font-heading">{(totalRescued / 1000).toFixed(2)}</span>
            <span className="text-xs font-mono text-slate-500">Metric Tons</span>
          </div>
        </div>
        <div className={`p-5 rounded-2xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <span className="block text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-2">Carbon Avoided</span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black font-heading text-emerald-400">{totalCarbon}</span>
            <span className="text-xs font-mono text-slate-500">kg CO2e</span>
          </div>
        </div>
        <div className={`p-5 rounded-2xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <span className="block text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-2">Match Efficiency</span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black font-heading text-indigo-400">{matchRatePercent}%</span>
            <span className="text-xs font-mono text-slate-500">Success Rate</span>
          </div>
        </div>
        <div className={`p-5 rounded-2xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <span className="block text-[10px] font-bold font-mono text-slate-500 uppercase tracking-widest mb-2">Rescue Couriers</span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black font-heading">{activeVolunteersCount}</span>
            <span className="text-xs font-mono text-slate-500">Active</span>
          </div>
        </div>
      </div>

      {/* Main Charts & Live Feed Section */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Visual Charts Widget */}
        <div className="lg:col-span-3">
          <div className={`p-6 rounded-3xl border h-full flex flex-col justify-between ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider">Surplus Diversion Over Time</h3>
                <p className="text-[10px] text-slate-500 font-sans mt-0.5">Kilograms of food diverted from landfill per day</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 border border-slate-800/80 rounded px-2 py-0.5 bg-slate-900/40">
                <Calendar className="w-3.5 h-3.5" />
                <span>Last 6 Days</span>
              </div>
            </div>

            {/* Custom Interactive SVG Chart */}
            <div className="relative w-full flex-1 min-h-[160px] flex items-center justify-center">
              <svg 
                viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                className="w-full h-full stroke-slate-800"
              >
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={disasterMode ? '#ef4444' : '#6366f1'} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={disasterMode ? '#ef4444' : '#6366f1'} stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Grid guidelines */}
                <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} strokeOpacity="0.1" strokeDasharray="2 3" />
                <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} strokeOpacity="0.1" strokeDasharray="2 3" />
                <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} strokeOpacity="0.15" />

                {/* Area Gradient fill */}
                <path d={areaPath} fill="url(#areaGrad)" />

                {/* Curve Stroke Line */}
                <path 
                  d={strokePath} 
                  fill="none" 
                  stroke={disasterMode ? '#ef4444' : '#6366f1'} 
                  strokeWidth="1.8" 
                  className="transition-colors duration-500"
                />

                {/* Hotspot data hover dots */}
                {points.map((p, idx) => (
                  <g 
                    key={idx}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(idx)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  >
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r={hoveredPoint === idx ? '3.5' : '2'} 
                      fill={disasterMode ? '#ef4444' : '#6366f1'}
                      className="transition-all"
                    />
                  </g>
                ))}
              </svg>

              {/* Float Chart Tooltip */}
              {hoveredPoint !== null && (
                <div 
                  className="absolute p-2.5 rounded-lg border border-slate-800 bg-slate-950/95 shadow-xl text-[10px] font-mono text-left z-10 animate-in fade-in zoom-in-95 pointer-events-none"
                  style={{
                    left: `${(hoveredPoint * (chartWidth - padding * 2)) / (chartData.length - 1) + 20}px`,
                    bottom: '75%',
                    transform: 'translateX(-50%)'
                  }}
                >
                  <span className="block text-slate-500 uppercase">Rescued:</span>
                  <span className="block font-bold text-slate-100">{chartData[hoveredPoint].rescued} kg</span>
                  <span className="block text-slate-500 mt-1 uppercase font-semibold">Carbon Offset:</span>
                  <span className="block text-emerald-400">{chartData[hoveredPoint].carbon} kg</span>
                </div>
              )}
            </div>

            {/* Chart Axes labels */}
            <div className="flex justify-between px-3 text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-2">
              {chartData.map((d, idx) => (
                <span key={idx}>{d.day}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Activity Feed Ticker & AI Alerts */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Insights & matchers */}
          <div className="p-5 rounded-2xl bg-indigo-950/15 border border-indigo-500/20 text-left space-y-3.5">
            <h4 className="font-heading font-extrabold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5 leading-none">
              <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
              AI Logistics Diagnostics
            </h4>
            <div className="space-y-2 text-[10px] text-slate-300 font-sans leading-relaxed">
              <p>🎯 <strong>Optimal Matching:</strong> 96.2% of surplus donations assigned to vehicles within 1200 meters.</p>
              <p>🔥 <strong>Demand Prediction:</strong> Expected 45% lunch volume spike at Central Market Depot tomorrow.</p>
              {disasterMode && (
                <p className="text-red-400">⚠️ <strong>Shortage alert:</strong> Medical kits in Sector 4 below buffer capacity of 10%.</p>
              )}
            </div>
          </div>

          {/* Live Activity Stream */}
          <div className={`p-6 rounded-3xl border text-left flex-1 ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-indigo-400" />
              Surplus Operations Feed
            </h3>

            <div className="space-y-3.5 max-h-[170px] overflow-y-auto pr-1">
              {donations.map((d, idx) => (
                <div key={idx} className="flex gap-2 text-[10.5px] leading-relaxed border-b border-slate-900/60 pb-2">
                  <span className="text-slate-500 shrink-0">[{d.timestamp}]</span>
                  <p className="text-slate-300 font-sans">
                    <strong>{d.donor}</strong> listed <strong>{d.item}</strong> ({d.quantity} units) under status: 
                    <span className="ml-1 text-[9px] font-mono uppercase bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded">
                      {d.status}
                    </span>
                  </p>
                </div>
              ))}
              <div className="flex gap-2 text-[10.5px] leading-relaxed border-b border-slate-900/60 pb-2">
                <span className="text-slate-500 shrink-0">[1 hr ago]</span>
                <p className="text-slate-300 font-sans">Volunteer Sophia Chen accepted bakery routing.</p>
              </div>
              <div className="flex gap-2 text-[10.5px] leading-relaxed border-b border-slate-900/60 pb-2">
                <span className="text-slate-500 shrink-0">[2 hr ago]</span>
                <p className="text-slate-300 font-sans">Safe Haven NGO verified meal kits allocation.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
