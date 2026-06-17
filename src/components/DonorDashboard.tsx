import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Donation } from '../context/AppContext';
import { 
  Plus, 
  Upload, 
  Sparkles, 
  Clock, 
  TrendingUp, 
  Scale, 
  Utensils, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export const DonorDashboard: React.FC = () => {
  const { donations, addDonation, disasterMode } = useApp();

  // Form states
  const [item, setItem] = useState('');
  const [category, setCategory] = useState<Donation['category']>('meal');
  const [quantity, setQuantity] = useState(25);
  const [location, setLocation] = useState('Plaza Gourmet Wing');
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // AI suggestion helper
  const getAiSuggestion = (cat: Donation['category']) => {
    switch (cat) {
      case 'meal':
        return 'Thermal-insulated food boxes are required. Consume within 3 hours of packaging.';
      case 'produce':
        return 'Aerated plastic crates recommended. Maintain ambient moisture level of 60%.';
      case 'bakery':
        return 'Paper packaging inside structural crates to prevent compaction.';
      case 'canned':
        return 'No specific thermal requirements. Stack up to 4 layers maximum.';
      case 'water':
        return 'Sterilized containers. Keep away from direct solar radiation.';
      case 'medical':
        return 'CRITICAL: Seal in water-tight protective envelopes immediately.';
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const simulateUpload = () => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      // Mock images based on category
      const foodImages: Record<string, string> = {
        meal: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=120&auto=format&fit=crop&q=60',
        produce: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=120&auto=format&fit=crop&q=60',
        bakery: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&auto=format&fit=crop&q=60',
        canned: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=120&auto=format&fit=crop&q=60',
        water: 'https://images.unsplash.com/photo-1548839130-3bf004c8f5f4?w=120&auto=format&fit=crop&q=60',
        medical: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=120&auto=format&fit=crop&q=60'
      };
      setUploadedImage(foodImages[category] || foodImages.meal);
    }, 1500);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    simulateUpload();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!item.trim()) return;

    // Create coords based on random grid point near donor clusters
    const coordinates = {
      x: Math.floor(Math.random() * 30) + 20, // 20-50 x
      y: Math.floor(Math.random() * 40) + 30  // 30-70 y
    };

    addDonation({
      donor: 'Main Plaza Grocers',
      item,
      category,
      quantity,
      location,
      coordinates,
      urgency: disasterMode ? 'critical' : quantity > 60 ? 'high' : 'normal',
      aiSuggestedPackaging: getAiSuggestion(category),
      image: uploadedImage || undefined
    });

    // Reset Form
    setItem('');
    setQuantity(25);
    setUploadedImage(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className={`p-6 rounded-2xl border ${
          disasterMode ? 'bg-red-950/20 border-red-500/15' : 'glass-card'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Active donations</span>
            <Scale className="w-5 h-5 text-indigo-400" />
          </div>
          <span className="text-3xl font-extrabold font-heading">
            {donations.filter(d => d.status !== 'delivered').length}
          </span>
          <p className="text-xs text-slate-500 mt-2 font-sans">Awaiting courier pickup or in transit.</p>
        </div>

        <div className={`p-6 rounded-2xl border ${
          disasterMode ? 'bg-red-950/20 border-red-500/15' : 'glass-card'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">CO2 Footprint Offset</span>
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-3xl font-extrabold font-heading text-emerald-400">
            {(donations.reduce((acc, d) => acc + d.quantity, 0) * 1.8).toFixed(1)} kg
          </span>
          <p className="text-xs text-slate-500 mt-2 font-sans">Calculated via landfill diversion models.</p>
        </div>

        <div className={`p-6 rounded-2xl border ${
          disasterMode ? 'bg-red-950/20 border-red-500/15' : 'glass-card'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">Rescued Meals</span>
            <Utensils className="w-5 h-5 text-amber-400" />
          </div>
          <span className="text-3xl font-extrabold font-heading">
            {(donations.reduce((acc, d) => acc + d.quantity, 0) * 2.1).toFixed(0)} meals
          </span>
          <p className="text-xs text-slate-500 mt-2 font-sans">Distributed directly to local NGO networks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Create Donation Form */}
        <div className="lg:col-span-3">
          <div className={`p-6 rounded-3xl border h-full flex flex-col justify-between ${
            disasterMode 
              ? 'bg-slate-950/80 border-red-500/30 shadow-xl shadow-red-950/10' 
              : 'glass-panel'
          }`}>
            <div>
              <h3 className="text-lg font-heading font-bold mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-500" />
                {disasterMode ? 'Publish Crisis SOS Donation' : 'Publish Surplus Rescue'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Food Item Name */}
                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">Surplus Item / Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sourdough Boules, Warm Chicken Rice Bowls..."
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                {/* Category & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Donation['category'])}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    >
                      <option value="meal">Hot Ready-Meal</option>
                      <option value="produce">Fresh Produce</option>
                      <option value="bakery">Bakery / Grain</option>
                      <option value="canned">Canned / Non-Perish</option>
                      <option value="water">Potable Water</option>
                      <option value="medical">Medical Trauma Kit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">Dispatch Address</label>
                    <select
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/40 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                    >
                      <option value="Plaza Gourmet Wing">Plaza Gourmet Wing (Main)</option>
                      <option value="Eastside Baker Row">Eastside Baker Row (Depot)</option>
                      <option value="Midtown Veggie Hub">Midtown Veggie Hub (Loading Bay)</option>
                      <option value="South Valley Farm Store">South Valley Farm Store (Warehouse)</option>
                    </select>
                  </div>
                </div>

                {/* Quantity Selector Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">Weight / Volume</label>
                    <span className="text-xs font-mono font-bold text-indigo-400">{quantity} kg</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="150"
                    step="5"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                    <span>5 kg</span>
                    <span>75 kg</span>
                    <span>150 kg</span>
                  </div>
                </div>

                {/* Drag-and-Drop Image Uploader */}
                <div>
                  <label className="block text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-2">Verification Photo</label>
                  <div
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                    onClick={() => simulateUpload()}
                    className={`w-full py-6 px-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                      dragActive
                        ? 'border-indigo-500 bg-indigo-500/5'
                        : uploadedImage
                          ? 'border-emerald-500/40 bg-emerald-500/5'
                          : 'border-slate-800 hover:border-slate-700 bg-slate-900/20'
                    }`}
                  >
                    {uploading ? (
                      <div className="text-center">
                        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                        <span className="text-xs font-mono text-slate-400">Verifying item freshness via AI...</span>
                      </div>
                    ) : uploadedImage ? (
                      <div className="flex items-center gap-3.5 w-full">
                        <img 
                          src={uploadedImage} 
                          alt="Freshness Verification" 
                          className="w-14 h-14 object-cover rounded-lg border border-emerald-500/30"
                        />
                        <div className="text-left">
                          <span className="text-xs font-bold font-mono text-emerald-400 flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5" /> AI Freshness Verified
                          </span>
                          <span className="block text-[10px] text-slate-500 font-mono">Confidence rating: 98.4%</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-slate-500 hover:text-slate-400">
                        <Upload className="w-6 h-6 mx-auto mb-2 text-indigo-400" />
                        <span className="block text-xs font-semibold">Drop verification photo or click to browse</span>
                        <span className="block text-[9px] font-mono text-slate-600 mt-1">PNG, JPG up to 5MB</span>
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>

            {/* Submit Action */}
            <div className="mt-8 pt-5 border-t border-slate-900/40 dark:border-slate-800/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
                <Clock className="w-4 h-4 text-slate-500" />
                <span>Publishes directly to Volunteer radar.</span>
              </div>
              <button
                onClick={handleSubmit}
                disabled={!item.trim()}
                className={`px-6 py-2.5 rounded-xl text-xs font-extrabold tracking-wide uppercase transition-all duration-300 hover:scale-103 active:scale-97 cursor-pointer ${
                  !item.trim()
                    ? 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                    : disasterMode
                      ? 'bg-red-600 text-white shadow-lg shadow-red-950/20 hover:bg-red-500'
                      : 'bg-indigo-600 text-white shadow-lg shadow-indigo-950/20 hover:bg-indigo-500'
                }`}
              >
                Create Listing
              </button>
            </div>
          </div>
        </div>

        {/* AI Recommendations & Live Donations list */}
        <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
          {/* AI Packaging Recommendations */}
          <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-500/25">
            <h4 className="font-heading font-extrabold text-xs uppercase tracking-widest text-indigo-400 flex items-center gap-1.5 mb-3">
              <Sparkles className="w-4 h-4 animate-pulse" />
              AI Packaging Recommender
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {getAiSuggestion(category)}
            </p>
            <div className="mt-3.5 p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/10 text-[10px] text-slate-400 font-mono">
              💡 Automated matching system aligns this with vehicles having active climate cooling modules.
            </div>
          </div>

          {/* Active Donations Stream */}
          <div className={`p-6 rounded-3xl border flex-1 ${
            disasterMode ? 'bg-slate-950/80 border-red-500/15' : 'glass-panel'
          }`}>
            <h3 className="text-sm font-bold font-mono text-slate-400 uppercase tracking-wider mb-5">Your active listings</h3>

            {donations.length === 0 ? (
              <div className="h-48 flex flex-col justify-center items-center text-center text-slate-600">
                <AlertCircle className="w-8 h-8 mb-2 stroke-slate-700" />
                <p className="text-xs font-semibold">No active donations listed.</p>
                <p className="text-[10px] mt-1">Publish surplus food to see tracking state.</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {donations.map((d) => (
                  <div 
                    key={d.id} 
                    className="p-3.5 rounded-xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-800 transition-colors flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      {d.image ? (
                        <img 
                          src={d.image} 
                          alt={d.item} 
                          className="w-10 h-10 object-cover rounded-lg border border-slate-800"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center font-bold text-xs border border-slate-800">
                          🥗
                        </div>
                      )}
                      <div className="text-left">
                        <span className="block text-xs font-bold text-slate-200 line-clamp-1">{d.item}</span>
                        <span className="block text-[9px] text-slate-500 font-mono mt-0.5">{d.quantity} kg • {d.location}</span>
                      </div>
                    </div>

                    <span className={`text-[9px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full ${
                      d.status === 'delivered'
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : d.status === 'transit'
                          ? 'bg-amber-500/25 text-amber-300 animate-pulse'
                          : 'bg-indigo-500/25 text-indigo-300'
                    }`}>
                      {d.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
