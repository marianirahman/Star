
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import { AircraftType, DesignState, GenerationResult, ViewMode } from './types';
import { THEMES, AMENITIES, MODELS } from './constants';
import { generateDesignContent } from './services/geminiService';
import { 
  ChevronRight, 
  Sparkles, 
  Loader2, 
  Download, 
  Share2, 
  MapPin, 
  Wind, 
  Zap, 
  Maximize2,
  Diamond,
  Eye,
  Layout
} from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('config');
  const [activeTab, setActiveTab] = useState<'exterior' | 'interior'>('exterior');
  const [design, setDesign] = useState<DesignState>({
    modelName: MODELS[0].name,
    type: AircraftType.ULTRA_LONG_RANGE,
    exteriorTheme: THEMES[0].name,
    interiorStyle: 'Contemporary Minimalist with cream leather and mahogany',
    brandIdentity: 'A soaring eagle in rose gold, minimalist and modern',
    amenities: ['spa', 'dining'],
    range: MODELS[0].range,
    capacity: MODELS[0].capacity,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);

  const handleDesignChange = (updates: Partial<DesignState>) => {
    setDesign(prev => ({ ...prev, ...updates }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await generateDesignContent(design);
      setResult(data);
      setViewMode('preview');
      setActiveTab('exterior');
    } catch (error) {
      console.error("Generation failed", error);
      alert("Something went wrong with the AI designer. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleAmenity = (id: string) => {
    setDesign(prev => ({
      ...prev,
      amenities: prev.amenities.includes(id) 
        ? prev.amenities.filter(a => a !== id)
        : [...prev.amenities, id]
    }));
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-500/30">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {viewMode === 'config' ? (
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Configuration */}
            <div className="lg:col-span-7 space-y-10">
              <section>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-6">
                  <Diamond className="w-3 h-3" />
                  Elite Engineering
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                  Conceive Your Masterpiece
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                  The Aetheris Studio merges cutting-edge aerospace engineering with 
                  AI-driven aesthetic curation to build the world's most exclusive aircraft.
                </p>
              </section>

              <div className="space-y-8">
                {/* Brand Identity */}
                <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                  <label className="block text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Brand Identity & Logo
                  </label>
                  <textarea 
                    value={design.brandIdentity}
                    onChange={(e) => handleDesignChange({ brandIdentity: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all h-24 resize-none"
                    placeholder="E.g., A minimalist geometric sun in platinum..."
                  />
                  <p className="text-xs text-slate-500 mt-2">Our AI will generate a unique brand mark for your personal fleet.</p>
                </div>

                {/* Model Selection */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Select Airframe Base</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {MODELS.map((model) => (
                      <button
                        key={model.name}
                        onClick={() => handleDesignChange({ modelName: model.name, range: model.range, capacity: model.capacity })}
                        className={`p-4 rounded-xl border text-left transition-all ${
                          design.modelName === model.name 
                          ? 'border-amber-500 bg-amber-500/5 shadow-lg shadow-amber-500/5' 
                          : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
                        }`}
                      >
                        <div className="font-semibold text-slate-100">{model.name}</div>
                        <div className="text-xs text-slate-500 mt-1">{model.range}nm Range | {model.capacity} Seats</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Aesthetic Theme */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Interior Aesthetic</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {THEMES.map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() => handleDesignChange({ exteriorTheme: theme.name })}
                        className={`group p-3 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                          design.exteriorTheme === theme.name
                          ? 'border-amber-500 bg-amber-500/5'
                          : 'border-slate-800 bg-slate-900/40'
                        }`}
                      >
                        <div className={`w-full h-12 rounded-lg ${theme.color} opacity-80 group-hover:opacity-100 transition-opacity`} />
                        <span className="text-xs font-medium text-slate-200">{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Premium Amenities</label>
                  <div className="flex flex-wrap gap-3">
                    {AMENITIES.map((amenity) => (
                      <button
                        key={amenity.id}
                        onClick={() => toggleAmenity(amenity.id)}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm transition-all ${
                          design.amenities.includes(amenity.id)
                          ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                          : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {amenity.icon}
                        <span>{amenity.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Interior Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Cabin Atmosphere</label>
                  <textarea 
                    value={design.interiorStyle}
                    onChange={(e) => handleDesignChange({ interiorStyle: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none transition-all h-32 resize-none"
                    placeholder="Describe the desired ambiance, materials, or lighting..."
                  />
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center gap-3 text-lg font-semibold transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span>Forging Brand & Aircraft...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-6 h-6" />
                      <span>Manifest Design</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Visualizer Placeholder */}
            <div className="lg:col-span-5 hidden lg:block sticky top-24 h-fit">
              <div className="relative aspect-[4/5] rounded-[2rem] border border-slate-800 bg-slate-900/20 overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/80" />
                <img 
                  src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=800" 
                  alt="Aviation Inspiration" 
                  className="w-full h-full object-cover grayscale opacity-30 mix-blend-overlay group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="p-6 bg-slate-950/60 backdrop-blur-xl border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="w-5 h-5 text-amber-500" />
                      <span className="text-xs uppercase tracking-widest font-bold text-slate-400">Current Configuration</span>
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-white">{design.modelName}</h3>
                    <p className="text-slate-400 text-sm mt-2">
                      {design.exteriorTheme} interior with {design.amenities.length} bespoke additions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Results View */}
            <div className="flex flex-col md:flex-row items-end justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className="relative h-24 w-24 rounded-2xl overflow-hidden border border-amber-500/30 bg-slate-950 shadow-2xl shadow-amber-500/10">
                   <img src={result?.logoUrl} alt="Brand Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <button 
                    onClick={() => setViewMode('config')}
                    className="text-amber-500 flex items-center gap-2 mb-2 hover:underline font-medium text-sm"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    Refine Identity
                  </button>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">The {design.modelName}</h2>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button className="p-3 bg-slate-900 border border-slate-800 rounded-xl hover:border-amber-500/50 transition-colors">
                  <Share2 className="w-5 h-5 text-slate-300" />
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-900 rounded-xl font-semibold hover:bg-white transition-all shadow-lg">
                  <Download className="w-5 h-5" />
                  <span>Build Portfolio</span>
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-10">
              {/* Main Image Viewport */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex gap-2 p-1 bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl w-fit">
                  <button 
                    onClick={() => setActiveTab('exterior')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'exterior' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Layout className="w-4 h-4" />
                    Full Body
                  </button>
                  <button 
                    onClick={() => setActiveTab('interior')}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'interior' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Eye className="w-4 h-4" />
                    Cabin Interior
                  </button>
                </div>

                <div className="relative rounded-3xl overflow-hidden shadow-2xl group border border-slate-800 aspect-video">
                  <img 
                    src={activeTab === 'exterior' ? result?.exteriorImageUrl : result?.imageUrl} 
                    alt="Aircraft Visualization" 
                    className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500"
                  />
                  <div className="absolute top-6 left-6 p-4 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                     <div className="flex items-center gap-3">
                        <img src={result?.logoUrl} className="w-8 h-8 rounded-full" alt="Mini Logo" />
                        <span className="text-white font-serif font-bold tracking-widest text-sm uppercase">Legacy Series</span>
                     </div>
                  </div>
                  <button className="absolute top-6 right-6 p-2 bg-black/40 backdrop-blur-md rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-8 grid sm:grid-cols-2 gap-8">
                   <div className="space-y-4">
                     <h3 className="text-2xl font-serif font-bold text-amber-500">Bespoke Brand Mark</h3>
                     <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 aspect-square max-w-[200px] flex items-center justify-center">
                        <img src={result?.logoUrl} alt="Logo Detail" className="w-full h-full object-contain" />
                     </div>
                     <p className="text-sm text-slate-400 leading-relaxed">
                        A custom visual signature engineered to reflect your specific aesthetic requirements.
                     </p>
                   </div>
                   <div className="space-y-4">
                     <h3 className="text-2xl font-serif font-bold text-amber-500">Design Ethos</h3>
                     <p className="text-lg text-slate-300 leading-relaxed italic border-l-2 border-amber-500/30 pl-6">
                        "{result?.description}"
                      </p>
                   </div>
                </div>
              </div>

              {/* Specs & Tech */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    Engineering Dossier
                  </h4>
                  
                  <div className="space-y-6">
                    <SpecItem label="Propulsion" value={result?.specs.engines} />
                    <SpecItem label="Velocity" value={result?.specs.maxSpeed} />
                    <SpecItem label="Endurance" value={result?.specs.range} />
                    <SpecItem label="Systems" value={result?.specs.avionics} />
                  </div>

                  <div className="mt-10 pt-8 border-t border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-slate-400 text-sm">Design Credential</span>
                      <span className="text-amber-500 text-xs font-mono uppercase">Certified</span>
                    </div>
                    <div className="flex -space-x-3 overflow-hidden">
                      {[1,2,3,4].map(i => (
                        <img 
                          key={i}
                          className="inline-block h-8 w-8 rounded-full ring-2 ring-slate-900" 
                          src={`https://picsum.photos/seed/${i+10}/100/100`} 
                          alt="" 
                        />
                      ))}
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-800 ring-2 ring-slate-900 text-[10px] text-white">
                        +12
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-3xl p-8 flex items-center gap-4">
                  <div className="bg-amber-500 p-2 rounded-lg">
                    <MapPin className="w-6 h-6 text-slate-950" />
                  </div>
                  <div>
                    <div className="text-amber-500 font-bold">Assembly Ready</div>
                    <div className="text-slate-400 text-sm">Custom livery slot available Q4 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-slate-900 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-slate-500 text-sm">
            © 2025 Aetheris Aerospace Industries. All Rights Reserved.
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Concierge</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const SpecItem = ({ label, value }: { label: string, value?: string }) => (
  <div className="space-y-1">
    <div className="text-slate-500 text-xs font-medium uppercase tracking-wider">{label}</div>
    <div className="text-white font-semibold text-lg">{value || 'Generating...'}</div>
  </div>
);

export default App;
