import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Request, VolunteerTask } from '../context/AppContext';
import { 
  Send, 
  ArrowRight, 
  Clock, 
  User, 
  ListFilter,
  Truck,
  PackageCheck,
  Building
} from 'lucide-react';

export const NgoDashboard: React.FC = () => {
  const { 
    requests, 
    addRequest, 
    tasks, 
    updateTaskStatus, 
    disasterMode 
  } = useApp();

  // Form states
  const [item, setItem] = useState('');
  const [category, setCategory] = useState<Request['category']>('meal');
  const [quantityNeeded, setQuantityNeeded] = useState(50);
  const [location, setLocation] = useState('Eastside Mission St');

  // Kanban filters/columns
  const availableTasks = tasks.filter(t => t.status === 'available');
  const transitTasks = tasks.filter(t => t.status === 'transit');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.trim()) return;

    const coordinates = {
      x: Math.floor(Math.random() * 40) + 50, // 50-90 x
      y: Math.floor(Math.random() * 30) + 40  // 40-70 y
    };

    addRequest({
      ngo: 'Second Harvest Relief',
      item,
      category,
      quantityNeeded,
      location,
      coordinates,
      urgency: disasterMode ? 'critical' : 'normal'
    });

    setItem('');
    setQuantityNeeded(50);
  };

  const handlePromoteTask = (taskId: string, currentStatus: VolunteerTask['status']) => {
    if (currentStatus === 'available') {
      updateTaskStatus(taskId, 'transit');
    } else if (currentStatus === 'transit') {
      updateTaskStatus(taskId, 'completed');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Upper request creator and timeline tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Request Form */}
        <div className={`p-6 rounded-3xl border ${
          disasterMode ? 'bg-slate-950/80 border-red-500/30 shadow-xl shadow-red-950/10' : 'glass-panel'
        }`}>
          <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-5 flex items-center gap-2">
            <Building className="w-4 h-4 text-indigo-400" />
            {disasterMode ? 'Publish Emergency SOS Request' : 'Post Resource Request'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1">Required item</label>
              <input
                type="text"
                required
                placeholder="e.g. Bottled water cases, blankets..."
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Request['category'])}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="meal">Ready Meals</option>
                  <option value="produce">Fresh Foods</option>
                  <option value="water">Potable Water</option>
                  <option value="medical">Medical Kit</option>
                  <option value="canned">Canned Items</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider mb-1">Address</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                >
                  <option value="Eastside Mission St">Eastside Mission St</option>
                  <option value="South Valley Youth Center">South Valley Youth Center</option>
                  <option value="Sector-4 Flooded Zone">Sector-4 Flooded Zone</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">Quantity Needed</label>
                <span className="text-xs font-mono text-indigo-400">{quantityNeeded} items</span>
              </div>
              <input
                type="range"
                min="10"
                max="300"
                step="10"
                value={quantityNeeded}
                onChange={(e) => setQuantityNeeded(Number(e.target.value))}
                className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={!item.trim()}
              className={`w-full py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                !item.trim()
                  ? 'bg-slate-900 border border-slate-800 text-slate-600'
                  : disasterMode
                    ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-950/20'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-950/20'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              Publish Requirement
            </button>
          </form>
        </div>

        {/* Requests Timeline Tracking Tracker */}
        <div className={`p-6 rounded-3xl border lg:col-span-2 ${
          disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
        }`}>
          <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-6">Active dispatch pipelines</h3>
          
          {requests.length === 0 ? (
            <div className="h-44 flex flex-col justify-center items-center text-center text-slate-600">
              <p className="text-xs font-semibold">No requests posted.</p>
              <p className="text-[10px] mt-1 font-mono">Fill out the requisition form to track pipelines.</p>
            </div>
          ) : (
            <div className="space-y-6 max-h-[200px] overflow-y-auto pr-1">
              {requests.map((r) => {
                const step = r.status === 'fulfilled' ? 4 : r.status === 'transit' ? 3 : r.status === 'assigned' ? 2 : 1;
                
                return (
                  <div key={r.id} className="p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60 text-left space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-200">{r.item}</span>
                        <span className="text-[9px] font-mono text-slate-500">• {r.quantityNeeded} units</span>
                      </div>
                      <span className={`text-[9.5px] font-mono uppercase font-bold tracking-widest ${
                        r.status === 'fulfilled' ? 'text-emerald-400' : 'text-indigo-400'
                      }`}>
                        ID: {r.id}
                      </span>
                    </div>

                    {/* Timeline bar */}
                    <div className="relative">
                      {/* Connection bar background */}
                      <div className="absolute top-2.5 left-2 right-2 h-0.5 bg-slate-800 z-0" />
                      <div 
                        className={`absolute top-2.5 left-2 h-0.5 z-0 transition-all duration-500 ${
                          disasterMode ? 'bg-red-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${(step - 1) * 33.3}%` }}
                      />

                      <div className="relative z-10 flex justify-between">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center">
                          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors ${
                            step >= 1 
                              ? disasterMode ? 'bg-red-950 border-red-500 text-red-400' : 'bg-indigo-950 border-indigo-500 text-indigo-400'
                              : 'bg-slate-900 border-slate-800 text-slate-600'
                          }`}>
                            1
                          </div>
                          <span className="text-[9px] font-mono font-bold text-slate-400 mt-1.5 uppercase tracking-wide">Created</span>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center">
                          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors ${
                            step >= 2 
                              ? disasterMode ? 'bg-red-950 border-red-500 text-red-400' : 'bg-indigo-950 border-indigo-500 text-indigo-400'
                              : 'bg-slate-900 border-slate-800 text-slate-600'
                          }`}>
                            {step >= 2 ? <User className="w-3 h-3" /> : '2'}
                          </div>
                          <span className="text-[9px] font-mono font-bold text-slate-400 mt-1.5 uppercase tracking-wide">Assigned</span>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center">
                          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors ${
                            step >= 3 
                              ? disasterMode ? 'bg-red-950 border-red-500 text-red-400' : 'bg-indigo-950 border-indigo-500 text-indigo-400'
                              : 'bg-slate-900 border-slate-800 text-slate-600'
                          }`}>
                            {step >= 3 ? <Truck className="w-3 h-3" /> : '3'}
                          </div>
                          <span className="text-[9px] font-mono font-bold text-slate-400 mt-1.5 uppercase tracking-wide">In Transit</span>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col items-center">
                          <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-bold border transition-colors ${
                            step >= 4 
                              ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                              : 'bg-slate-900 border-slate-800 text-slate-600'
                          }`}>
                            {step >= 4 ? <PackageCheck className="w-3.5 h-3.5" /> : '4'}
                          </div>
                          <span className="text-[9px] font-mono font-bold text-slate-400 mt-1.5 uppercase tracking-wide">Delivered</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Volunteer Assignment Board (Kanban Layout) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider">Volunteer Assignment Kanban Board</h3>
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500 border border-slate-800/80 rounded px-2.5 py-1">
            <ListFilter className="w-3.5 h-3.5" />
            <span>Dragging simulator enabled</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Column 1: Surplus Available */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 min-h-[350px] ${
            disasterMode ? 'bg-slate-950/60 border-red-500/10' : 'bg-slate-900/15 border-slate-800/40'
          }`}>
            <div className="flex justify-between items-center border-b border-slate-850 pb-2">
              <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                Surplus Pending
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800/50 text-slate-400">
                {availableTasks.length}
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto max-h-[380px] pr-1">
              {availableTasks.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center p-4 border border-dashed border-slate-800/40 rounded-2xl">
                  <p className="text-[10px] text-slate-500 font-mono">No available volunteer pick-ups.</p>
                </div>
              ) : (
                availableTasks.map(task => (
                  <KanbanCard 
                    key={task.id} 
                    task={task} 
                    onPromote={() => handlePromoteTask(task.id, 'available')} 
                    disasterMode={disasterMode}
                  />
                ))
              )}
            </div>
          </div>

          {/* Column 2: In Transit */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 min-h-[350px] ${
            disasterMode ? 'bg-slate-950/60 border-red-500/10' : 'bg-slate-900/15 border-slate-800/40'
          }`}>
            <div className="flex justify-between items-center border-b border-slate-850 pb-2">
              <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                In Transit
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800/50 text-slate-400">
                {transitTasks.length}
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto max-h-[380px] pr-1">
              {transitTasks.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center p-4 border border-dashed border-slate-800/40 rounded-2xl">
                  <p className="text-[10px] text-slate-500 font-mono">No couriers currently in transit.</p>
                </div>
              ) : (
                transitTasks.map(task => (
                  <KanbanCard 
                    key={task.id} 
                    task={task} 
                    onPromote={() => handlePromoteTask(task.id, 'transit')} 
                    disasterMode={disasterMode}
                  />
                ))
              )}
            </div>
          </div>

          {/* Column 3: Delivered / Handed over */}
          <div className={`p-5 rounded-3xl border flex flex-col gap-4 min-h-[350px] ${
            disasterMode ? 'bg-slate-950/60 border-red-500/10' : 'bg-slate-900/15 border-slate-800/40'
          }`}>
            <div className="flex justify-between items-center border-b border-slate-850 pb-2">
              <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Delivered
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800/50 text-slate-400">
                {completedTasks.length}
              </span>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto max-h-[380px] pr-1">
              {completedTasks.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center p-4 border border-dashed border-slate-800/40 rounded-2xl">
                  <p className="text-[10px] text-slate-500 font-mono">No deliveries completed in session.</p>
                </div>
              ) : (
                completedTasks.map(task => (
                  <KanbanCard 
                    key={task.id} 
                    task={task} 
                    disasterMode={disasterMode}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Internal sub-component for individual Kanban task cards
const KanbanCard: React.FC<{ task: VolunteerTask; onPromote?: () => void; disasterMode: boolean }> = ({ 
  task, 
  onPromote, 
  disasterMode 
}) => {
  return (
    <div className={`p-4 rounded-xl border text-left space-y-3 backdrop-blur shadow-md transition-all duration-300 hover:scale-[1.02] cursor-grab active:cursor-grabbing ${
      task.type === 'disaster-sos'
        ? 'bg-red-950/40 border-red-500/30 hover:border-red-500/50'
        : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
    }`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className={`text-[8.5px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded font-mono ${
            task.type === 'disaster-sos'
              ? 'bg-red-500/20 text-red-400'
              : task.type === 'rescue'
                ? 'bg-emerald-500/25 text-emerald-300'
                : 'bg-indigo-500/25 text-indigo-300'
          }`}>
            {task.type}
          </span>
          <h4 className="text-xs font-bold text-slate-200 mt-1.5 leading-tight">{task.item}</h4>
        </div>
      </div>

      <div className="space-y-1 text-[10px] text-slate-400 font-sans">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0"></span>
          <span className="truncate"><strong>From:</strong> {task.fromName}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0"></span>
          <span className="truncate"><strong>To:</strong> {task.toName}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-850 pt-2.5 mt-1">
        <span className="text-[9.5px] font-mono text-slate-500 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {task.estimatedTime}
        </span>
        
        {onPromote && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPromote();
            }}
            className={`px-2 py-1 rounded text-[9px] font-mono font-bold uppercase tracking-wider flex items-center gap-0.5 cursor-pointer ${
              task.status === 'available'
                ? disasterMode
                  ? 'bg-red-600 hover:bg-red-500 text-white shadow shadow-red-950/20'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow shadow-indigo-950/20'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow shadow-emerald-950/20'
            }`}
          >
            {task.status === 'available' ? 'Dispatch' : 'Deliver'}
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
