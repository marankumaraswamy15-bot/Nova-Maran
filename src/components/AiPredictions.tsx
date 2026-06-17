import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  TrendingUp, 
  ArrowRight,
  Lightbulb
} from 'lucide-react';

export const AiPredictions: React.FC = () => {
  const { disasterMode } = useApp();
  const [selectedZone, setSelectedZone] = useState<string>('zone-central');

  // Simulated predicted shortage data
  const predictionZones = [
    {
      id: 'zone-central',
      name: 'Downtown Commercial Grid',
      scarcityScore: 24,
      predictedShortage: 'Bakery surplus shortfall of 15% due to holiday closures.',
      restockPoint: 'Redirect bread surplus from Midtown Baker Row.',
      coords: { x: 30, y: 45 }
    },
    {
      id: 'zone-east',
      name: 'Eastside High-Density Housing',
      scarcityScore: 78,
      predictedShortage: 'Hot meal demands spike by 40% between 18:00 and 20:00.',
      restockPoint: 'Pre-schedule Rits Hotel gourmet food dispatches.',
      coords: { x: 70, y: 55 }
    },
    {
      id: 'zone-south',
      name: 'South Valley Youth Quadrant',
      scarcityScore: 45,
      predictedShortage: 'Fresh produce shortfalls predicted for weekend lunch hours.',
      restockPoint: 'Allocate extra harvest containers from South Valley Farm Store.',
      coords: { x: 25, y: 80 }
    }
  ];

  const activeZone = predictionZones.find(z => z.id === selectedZone) || predictionZones[0];

  // Custom forecast bar chart heights
  const forecasts = [
    { hour: '08:00', demand: 20 },
    { hour: '11:00', demand: 60 },
    { hour: '14:00', demand: 90 },
    { hour: '17:00', demand: 45 },
    { hour: '20:00', demand: 110 },
    { hour: '23:00', demand: 30 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Upper info card */}
      <div className={`p-6 rounded-3xl border text-left flex flex-col md:flex-row md:items-center justify-between gap-6 ${
        disasterMode ? 'bg-red-950/20 border-red-500/20' : 'bg-indigo-950/10 border-indigo-500/15'
      }`}>
        <div className="space-y-2">
          <h3 className="text-base font-heading font-black tracking-tight flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
            AI Demand Forecast Modeling
          </h3>
          <p className="text-xs text-slate-400 max-w-xl font-sans">
            By analyzing historical dining traffic, restaurant excess logs, and weather events, Relivo predicts food surplus shortages and demand spikes 24 hours in advance.
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Model Precision Rating</span>
          <span className="block text-2xl font-black font-heading text-indigo-400">97.8% ACC</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Shortage Zone Selector */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider text-left">Predicted Scarcity Zones</h4>
          
          <div className="space-y-3">
            {predictionZones.map((zone) => (
              <button
                key={zone.id}
                onClick={() => setSelectedZone(zone.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer ${
                  selectedZone === zone.id
                    ? disasterMode
                      ? 'bg-red-950/45 border-red-500/40 text-red-200'
                      : 'bg-indigo-600/15 border-indigo-500/30 text-indigo-400 dark:text-indigo-300 shadow'
                    : 'bg-slate-900/20 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                <div>
                  <span className="block text-xs font-bold text-slate-200">{zone.name}</span>
                  <span className="block text-[9px] font-mono text-slate-500 mt-1 uppercase tracking-wide">
                    Scarcity Risk: {zone.scarcityScore}%
                  </span>
                </div>
                <div className="shrink-0">
                  <div className={`w-8 h-2 rounded-full overflow-hidden bg-slate-900 border border-slate-800`}>
                    <div 
                      className={`h-full rounded-full ${
                        zone.scarcityScore > 70 
                          ? 'bg-red-500' 
                          : zone.scarcityScore > 40 
                            ? 'bg-amber-500' 
                            : 'bg-emerald-500'
                      }`}
                      style={{ width: `${zone.scarcityScore}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Zone Insights & Charts */}
        <div className="lg:col-span-3 space-y-6">
          {/* Diagnostic panel */}
          <div className={`p-6 rounded-3xl border text-left space-y-4 ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <h4 className="text-xs font-bold font-mono text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-indigo-400 animate-bounce" />
              AI Mitigating Dispatch Actions
            </h4>
            <div className="space-y-3.5">
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Shortfall Diagnostic</span>
                <p className="text-xs text-slate-200 font-semibold mt-1 font-sans">{activeZone.predictedShortage}</p>
              </div>
              <div className="h-px bg-slate-850" />
              <div>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">Optimized Counter-action</span>
                <p className="text-xs text-emerald-400 font-semibold mt-1 font-sans flex items-center gap-1.5">
                  <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
                  {activeZone.restockPoint}
                </p>
              </div>
            </div>
          </div>

          {/* Hourly Forecast Bar Chart */}
          <div className={`p-6 rounded-3xl border ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <div className="flex justify-between items-center mb-6">
              <div className="text-left">
                <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">Demand Curve Forecast</h4>
                <span className="text-[9px] text-slate-500">Predicted resource requests over a 24-hour cycle</span>
              </div>
              <span className="text-[10px] font-mono text-indigo-400 font-bold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Spikes: 20:00
              </span>
            </div>

            {/* Custom Bar chart */}
            <div className="h-32 flex items-end justify-between gap-2.5 px-2.5">
              {forecasts.map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div 
                    className={`w-full rounded-t-lg transition-all duration-1000 ${
                      bar.demand > 80 
                        ? disasterMode ? 'bg-red-600' : 'bg-indigo-600'
                        : 'bg-slate-800/80 hover:bg-slate-700/80'
                    }`}
                    style={{ height: `${(bar.demand / 120) * 100}%` }}
                    title={`Predicted demand load: ${bar.demand}`}
                  />
                  <span className="text-[9px] font-mono text-slate-500">{bar.hour}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
