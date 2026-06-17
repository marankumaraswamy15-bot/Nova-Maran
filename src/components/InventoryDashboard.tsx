import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Warehouse, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Minus, 
  Database,
  Filter
} from 'lucide-react';

export const InventoryDashboard: React.FC = () => {
  const { inventory, updateInventoryQuantity, disasterMode, theme } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWarehouse, setSelectedWarehouse] = useState<'all' | 'Central Hub-A' | 'Eastside Depot' | 'North Storage Wing'>('all');

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWarehouse = selectedWarehouse === 'all' || item.warehouse === selectedWarehouse;
    return matchesSearch && matchesWarehouse;
  });

  const handleAdjustQuantity = (id: string, currentQty: number, adjustment: number) => {
    const targetItem = inventory.find(item => item.id === id);
    if (!targetItem) return;
    const newQty = Math.max(0, Math.min(targetItem.maxCapacity, currentQty + adjustment));
    updateInventoryQuantity(id, newQty);
  };

  const criticalItems = inventory.filter(item => item.status === 'critical' || item.status === 'low');

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Overview Stock indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Critical Supplies Warning */}
        <div className={`p-6 rounded-3xl border flex items-start gap-4 ${
          criticalItems.length > 0 
            ? 'bg-red-950/20 border-red-500/25 text-red-200' 
            : 'bg-emerald-950/20 border-emerald-500/20 text-emerald-200'
        }`}>
          <div className={`p-2.5 rounded-xl shrink-0 ${
            criticalItems.length > 0 ? 'bg-red-500/15 text-red-400' : 'bg-emerald-500/15 text-emerald-400'
          }`}>
            {criticalItems.length > 0 ? <AlertTriangle className="w-5.5 h-5.5 animate-bounce" /> : <CheckCircle2 className="w-5.5 h-5.5" />}
          </div>
          <div className="text-left">
            <h4 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-400 leading-none">Critical Supply Level</h4>
            <h3 className="text-lg font-black font-heading mt-2">
              {criticalItems.length > 0 ? `${criticalItems.length} items flagged` : 'All Stocks Stable'}
            </h3>
            <p className="text-[10px] text-slate-500 font-sans mt-1">Stock status assessed by daily safety buffers.</p>
          </div>
        </div>

        <div className={`p-6 rounded-3xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest leading-none">Total Warehouse Volume</span>
            <Database className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="text-2xl font-black font-heading">
            {inventory.reduce((acc, item) => acc + item.quantity, 0).toLocaleString()} units
          </span>
          <p className="text-[10px] text-slate-500 mt-2 font-sans">Active reserves ready for local delivery matching.</p>
        </div>

        <div className={`p-6 rounded-3xl border ${disasterMode ? 'bg-red-950/20 border-red-500/10' : 'glass-card'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold font-mono text-slate-500 uppercase tracking-widest leading-none">Warehouse Nodes</span>
            <Warehouse className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="text-2xl font-black font-heading">3 Active Hubs</span>
          <p className="text-[10px] text-slate-500 mt-2 font-sans">Distributed across metropolitan logistics grids.</p>
        </div>
      </div>

      {/* Inventory Filtering and Grid Lists */}
      <div className={`p-6 rounded-3xl border ${
        disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
      }`}>
        {/* Search & Filter Header bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900/40 dark:border-slate-800/40 pb-5 mb-6">
          <div className="relative max-w-sm w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search stocks (water, meals)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-3">
            <Filter className="w-4 h-4 text-slate-500 shrink-0" />
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'Central Hub-A', 'Eastside Depot', 'North Storage Wing'] as const).map(wh => (
                <button
                  key={wh}
                  onClick={() => setSelectedWarehouse(wh)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono uppercase tracking-wider transition border ${
                    selectedWarehouse === wh
                      ? disasterMode
                        ? 'bg-red-600 border-red-500 text-white shadow'
                        : 'bg-indigo-600 border-indigo-500 text-white shadow'
                      : theme === 'dark'
                        ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                        : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {wh === 'all' ? 'All Hubs' : wh}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stock items list details */}
        {filteredInventory.length === 0 ? (
          <div className="h-48 flex flex-col justify-center items-center text-center text-slate-600">
            <Database className="w-8 h-8 mb-2 stroke-slate-700" />
            <p className="text-xs font-semibold">No inventory records found.</p>
            <p className="text-[10px] mt-1">Expand search queries or check filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredInventory.map(item => {
              const pct = (item.quantity / item.maxCapacity) * 100;
              
              // Status Styling
              let pillColor = 'bg-slate-900 text-slate-400';
              let barColor = 'bg-indigo-500';
              if (item.status === 'critical') {
                pillColor = 'bg-red-950 border-red-500/30 text-red-400 animate-pulse';
                barColor = 'bg-red-500';
              } else if (item.status === 'low') {
                pillColor = 'bg-amber-950 border-amber-500/20 text-amber-400';
                barColor = 'bg-amber-500';
              } else if (item.status === 'full') {
                pillColor = 'bg-emerald-950 border-emerald-500/25 text-emerald-400';
                barColor = 'bg-emerald-500';
              }

              return (
                <div 
                  key={item.id}
                  className="p-5 rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-800 transition-all text-left flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-wide leading-none">{item.warehouse}</h4>
                        <h3 className="text-xs font-bold text-slate-200 mt-1.5">{item.name}</h3>
                      </div>
                      <span className={`text-[8.5px] font-mono uppercase font-extrabold px-2 py-0.5 rounded-full border ${pillColor}`}>
                        {item.status}
                      </span>
                    </div>

                    {/* Progress details */}
                    <div className="mt-4">
                      <div className="flex justify-between items-baseline mb-1.5 text-[10px] font-mono text-slate-400">
                        <span>Current Stock: <strong>{item.quantity.toLocaleString()}</strong></span>
                        <span>{pct.toFixed(0)}% Capacity</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quantity adjustments actions */}
                  <div className="flex items-center justify-between border-t border-slate-850/60 pt-3">
                    <span className="text-[8.5px] font-mono text-slate-500">Node ID: {item.id}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleAdjustQuantity(item.id, item.quantity, -50)}
                        className="w-7 h-7 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition cursor-pointer"
                        title="Reduce 50 units"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleAdjustQuantity(item.id, item.quantity, 50)}
                        className="w-7 h-7 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition cursor-pointer"
                        title="Add 50 units"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
