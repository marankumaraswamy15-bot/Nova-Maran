import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Plus, 
  Minus, 
  RotateCcw, 
  Flame, 
  Heart, 
  ShieldAlert, 
  Building
} from 'lucide-react';

export const InteractiveMap: React.FC<{ heightClass?: string }> = ({ heightClass = 'h-[550px]' }) => {
  const { activeHotspots, disasterMode, theme } = useApp();
  
  // Transform states
  const [scale, setScale] = useState<number>(1);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<any | null>(null);
  
  // Filters
  const [filterType, setFilterType] = useState<'all' | 'donation' | 'demand' | 'disaster'>('all');
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Zoom handlers
  const handleZoomIn = () => setScale(s => Math.min(s + 0.2, 3));
  const handleZoomOut = () => setScale(s => Math.max(s - 0.2, 0.6));
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setSelectedNode(null);
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Prevent dragging if clicking on a node or control button
    if ((e.target as HTMLElement).closest('.map-node') || (e.target as HTMLElement).closest('.map-control')) {
      return;
    }
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = 0.05;
    const delta = e.deltaY < 0 ? 1 : -1;
    setScale(s => Math.max(Math.min(s + delta * zoomFactor, 3), 0.6));
  };

  // Filtered hotspots
  const filteredHotspots = activeHotspots.filter(node => {
    if (filterType === 'all') return true;
    return node.type === filterType;
  });

  // Flow paths mock coordinates: (start, waypoint1, waypoint2, end)
  // Restaurant (30,45) -> Volunteer -> NGO (70, 55) -> Beneficiary (85, 75)
  const flowLines = [
    {
      id: 'flow-1',
      path: 'M 30,45 Q 45,30 55,35 T 70,55', // Curved bezier line
      color: disasterMode ? '#f87171' : '#10b981',
      speed: '12s'
    },
    {
      id: 'flow-2',
      path: 'M 42,68 Q 50,80 60,65 T 70,55',
      color: disasterMode ? '#fb923c' : '#8b5cf6',
      speed: '16s'
    },
    {
      id: 'flow-3',
      path: 'M 70,55 Q 78,65 82,70 T 90,82',
      color: disasterMode ? '#ef4444' : '#3b82f6',
      speed: '10s'
    }
  ];

  return (
    <div 
      ref={containerRef}
      className={`relative w-full rounded-2xl overflow-hidden border shadow-2xl transition-colors duration-500 select-none ${
        disasterMode
          ? 'bg-slate-950/90 border-red-500/25 shadow-red-950/15'
          : theme === 'dark'
            ? 'bg-slate-950/95 border-slate-800/80 shadow-black/30'
            : 'bg-slate-900 border-slate-200/80 shadow-slate-200/50'
      } ${heightClass}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Background Tech Grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#334155_1px,transparent_1px),linear-gradient(to_bottom,#334155_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      
      {/* Dynamic Radar Sweeps in Disaster Mode */}
      {disasterMode && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-radial-[circle_at_center,rgba(220,38,38,0.04)_0%,transparent_60%] animate-pulse" />
      )}

      {/* Floating Header Filters */}
      <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2 pointer-events-auto map-control">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border backdrop-blur-md ${
            filterType === 'all'
              ? disasterMode
                ? 'bg-red-600 border-red-500 text-white'
                : 'bg-indigo-600 border-indigo-500 text-white'
              : theme === 'dark'
                ? 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
                : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900'
          }`}
        >
          All Nodes
        </button>
        <button
          onClick={() => setFilterType('donation')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border backdrop-blur-md flex items-center gap-1.5 ${
            filterType === 'donation'
              ? 'bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-950/30'
              : theme === 'dark'
                ? 'bg-slate-900/80 border-slate-800 text-emerald-400 hover:text-emerald-300'
                : 'bg-white/80 border-slate-200 text-emerald-600 hover:text-emerald-700'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          Donors
        </button>
        <button
          onClick={() => setFilterType('demand')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border backdrop-blur-md flex items-center gap-1.5 ${
            filterType === 'demand'
              ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-950/30'
              : theme === 'dark'
                ? 'bg-slate-900/80 border-slate-800 text-indigo-400 hover:text-indigo-300'
                : 'bg-white/80 border-slate-200 text-indigo-600 hover:text-indigo-700'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
          NGO Demands
        </button>
        {disasterMode && (
          <button
            onClick={() => setFilterType('disaster')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border backdrop-blur-md flex items-center gap-1.5 ${
              filterType === 'disaster'
                ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-950/30'
                : 'bg-slate-900/80 border-slate-800 text-red-400 hover:text-red-300 animate-pulse'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
            Disasters
          </button>
        )}
      </div>

      {/* Floating Map Zoom Tools */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 pointer-events-auto map-control">
        <button
          onClick={handleZoomIn}
          className={`p-2 rounded-xl border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 ${
            theme === 'dark' 
              ? 'bg-slate-900/85 border-slate-800 text-slate-300 hover:text-white' 
              : 'bg-white/90 border-slate-200 text-slate-700 hover:text-slate-950'
          }`}
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className={`p-2 rounded-xl border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 ${
            theme === 'dark' 
              ? 'bg-slate-900/85 border-slate-800 text-slate-300 hover:text-white' 
              : 'bg-white/90 border-slate-200 text-slate-700 hover:text-slate-950'
          }`}
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          onClick={handleReset}
          className={`p-2 rounded-xl border backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 ${
            theme === 'dark' 
              ? 'bg-slate-900/85 border-slate-800 text-slate-300 hover:text-white' 
              : 'bg-white/90 border-slate-200 text-slate-700 hover:text-slate-950'
          }`}
          title="Reset View"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Map Viewport Area */}
      <div 
        className="w-full h-full custom-map-viewport transition-transform duration-75 origin-center"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
        }}
      >
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full min-w-[700px] aspect-[16/9] stroke-slate-800 select-none"
        >
          {/* Mock City Topography Roads (Vector Art lines) */}
          <g strokeWidth="0.15" strokeOpacity="0.4" fill="none" className="stroke-slate-700">
            {/* Grid Arteries */}
            <path d="M 0,10 H 100 M 0,25 H 100 M 0,40 H 100 M 0,55 H 100 M 0,70 H 100 M 0,85 H 100" />
            <path d="M 10,0 V 100 M 25,0 V 100 M 40,0 V 100 M 55,0 V 100 M 70,0 V 100 M 85,0 V 100" />
            {/* Diagonal Highways */}
            <path d="M 0,0 L 100,100 M 100,0 L 0,100 M 0,50 L 50,0 M 50,100 L 100,50" />
            {/* Curved Bay/Waterfront contour */}
            <path d="M 0,90 Q 20,80 30,50 T 60,20 T 100,0" strokeWidth="0.5" strokeDasharray="1 1" className="stroke-slate-500" />
          </g>

          {/* Animated Resource Flow Lines */}
          <g fill="none" strokeWidth="0.55">
            {flowLines.map((line) => (
              <g key={line.id}>
                {/* Background Shadow line */}
                <path 
                  d={line.path} 
                  stroke={line.color} 
                  strokeOpacity="0.15" 
                  strokeWidth="1.2"
                />
                {/* Glowing flow vector */}
                <path 
                  d={line.path} 
                  stroke={line.color} 
                  strokeOpacity="0.85" 
                  strokeDasharray="4 8"
                  style={{ animation: `dash ${line.speed} linear infinite` }}
                />
              </g>
            ))}
          </g>

          {/* Interactive Heatmap Nodes */}
          {filteredHotspots.map((node) => {
            const isSelected = selectedNode?.id === node.id;
            
            // Theme Colors for node styles
            let color = 'text-indigo-400 fill-indigo-400/20 stroke-indigo-500';
            if (node.type === 'donation') {
              color = 'text-emerald-400 fill-emerald-400/20 stroke-emerald-500';
            } else if (node.type === 'disaster') {
              color = 'text-red-500 fill-red-500/10 stroke-red-500';
            }

            return (
              <g 
                key={node.id} 
                className="map-node group cursor-pointer pointer-events-auto"
                transform={`translate(${node.coordinates.x}, ${node.coordinates.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedNode(node);
                }}
              >
                {/* Glowing Concentric Pulse Ring */}
                {node.type === 'disaster' && (
                  <circle 
                    r="6.5" 
                    fill="none" 
                    className="stroke-red-500/60 animate-pulse-ring" 
                    strokeWidth="0.45"
                  />
                )}
                {node.type === 'donation' && (
                  <circle 
                    r="4.5" 
                    fill="none" 
                    className="stroke-emerald-400/35 animate-pulse-ring" 
                    strokeWidth="0.3"
                  />
                )}
                
                {/* Main Node Circle */}
                <circle 
                  r={isSelected ? '2.5' : '1.8'} 
                  className={`transition-all duration-300 shadow-xl ${color} ${
                    isSelected ? 'stroke-[0.8]' : 'stroke-[0.4] hover:stroke-[0.7]'
                  }`}
                />

                {/* Micro Label Pin Overlay */}
                <circle 
                  r="0.4" 
                  fill="#ffffff" 
                  className={isSelected ? 'opacity-100' : 'opacity-30 group-hover:opacity-100'} 
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Floating Node Details Card Overlay (Vercel Style) */}
      {selectedNode && (
        <div className="absolute bottom-4 left-4 right-4 md:right-auto md:max-w-sm z-20 pointer-events-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className={`p-4 rounded-xl border shadow-2xl backdrop-blur-xl transition-all duration-500 ${
            selectedNode.type === 'disaster'
              ? 'bg-red-950/90 border-red-500/40 text-red-100'
              : theme === 'dark'
                ? 'bg-slate-900/95 border-slate-800/80 text-slate-100'
                : 'bg-white/95 border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-start justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${
                  selectedNode.type === 'disaster' 
                    ? 'bg-red-500/20 text-red-400 animate-pulse'
                    : selectedNode.type === 'donation'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-indigo-500/20 text-indigo-400'
                }`}>
                  {selectedNode.type === 'disaster' ? (
                    <Flame className="w-4 h-4" />
                  ) : selectedNode.type === 'donation' ? (
                    <Heart className="w-4 h-4" />
                  ) : (
                    <Building className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-400 leading-none">
                    {selectedNode.type === 'disaster' ? 'SOS incident' : selectedNode.type === 'donation' ? 'active donation' : 'ngo requirement'}
                  </h4>
                  <h3 className="font-sans font-bold text-sm leading-tight mt-0.5">{selectedNode.name}</h3>
                </div>
              </div>
              <button 
                onClick={() => setSelectedNode(null)}
                className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 border border-slate-700/50 hover:border-slate-500 rounded text-slate-400 hover:text-slate-200 hover:bg-white/5 transition"
              >
                Close
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-3 leading-relaxed font-sans">{selectedNode.details}</p>

            <div className={`flex items-center justify-between border-t pt-2.5 text-[10px] font-mono ${
              selectedNode.type === 'disaster' ? 'border-red-500/20' : 'border-slate-800/60'
            }`}>
              <span className="text-slate-400">Current Load:</span>
              <span className={`font-bold ${
                selectedNode.type === 'disaster'
                  ? 'text-red-400'
                  : selectedNode.type === 'donation'
                    ? 'text-emerald-400'
                    : 'text-indigo-400'
              }`}>{selectedNode.value}</span>
            </div>

            {selectedNode.type === 'disaster' && (
              <div className="mt-3 p-2 rounded-lg bg-red-600/10 border border-red-500/20 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 animate-bounce" />
                <span className="text-[10px] font-sans font-semibold text-red-300">
                  Priority Vector active. Deliveries routed to this quadrant first.
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Helper Legend */}
      <div className={`absolute bottom-4 right-4 hidden md:flex items-center gap-3 px-3 py-2 rounded-xl border backdrop-blur-md text-[10px] font-semibold tracking-wide shadow-lg ${
        theme === 'dark' ? 'bg-slate-950/80 border-slate-800/80 text-slate-400' : 'bg-white/80 border-slate-200 text-slate-600'
      }`}>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Donors</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
          <span>NGOs</span>
        </div>
        <div className="flex items-center gap-1.5 font-bold">
          <span className="w-2 h-2 rounded-full bg-orange-400"></span>
          <span className="animate-pulse">Resource Flows</span>
        </div>
        {disasterMode && (
          <div className="flex items-center gap-1.5 text-red-500 font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-red-600"></span>
            <span>Crisis Zones</span>
          </div>
        )}
      </div>
    </div>
  );
};
