
import React, { useState, useEffect } from 'react';
import { 
  Info, Shell, MousePointer2, Layers, 
  Beaker, Microscope, Activity, Target, 
  Bug, Boxes, Sparkles, Monitor, Scan, 
  Zap, Wind, Thermometer, Search, Maximize2
} from 'lucide-react';

type SpecimenType = 'SNAIL' | 'BIVALVE' | 'SLUG';
type AnalysisMode = 'STANDARD' | 'XRAY' | 'THERMAL';

interface SpecimenPart {
  id: string;
  label: string;
  desc: string;
  x: string;
  y: string;
  category: 'Anatomy' | 'Physiology' | 'System';
}

const SPECIMENS: Record<SpecimenType, { name: string, subtitle: string, parts: SpecimenPart[] }> = {
  SNAIL: {
    name: "Helix Pomatia",
    subtitle: "Quruqlik Mollyuskasi Skanniri",
    parts: [
      { id: 'eye', label: 'Optik Retseptorlar', desc: 'Murakkab ko\'zlar paypaslagichlar uchida joylashgan bo\'lib, yorug\'lik darajasini va shakllarni aniqlaydi.', x: '18%', y: '20%', category: 'Anatomy' },
      { id: 'radula', label: 'Radula Apparati', desc: 'Xitinli tishchalar bilan qoplangan mushakdor til. Oziqani mexanik maydalash markazi.', x: '24%', y: '45%', category: 'Anatomy' },
      { id: 'lung', label: 'Pnevmonik Kamera', desc: 'Mantiya bo\'shlig\'i o\'pka vazifasini bajaradi. Yuqori qon tomirlar tarmog\'i bilan qoplangan.', x: '55%', y: '35%', category: 'Physiology' },
      { id: 'heart', label: 'Kardiologik Tizim', desc: 'Ikki kamerali yurak (bo\'lmacha va qorincha). Ochiq qon aylanish tizimini boshqaradi.', x: '48%', y: '42%', category: 'System' },
      { id: 'foot', label: 'Ventral Muskulatura', desc: 'Harakatlanish uchun mas\'ul bo\'lgan kuchli silliq muskullar to\'plami.', x: '45%', y: '80%', category: 'Anatomy' }
    ]
  },
  BIVALVE: {
    name: "Anodonta Cygnea",
    subtitle: "Filtrator Tizimi Tahlili",
    parts: [
      { id: 'siphon', label: 'Kirish Sifoni', desc: 'Suv va oziqa zarralari mantiya bo\'shlig\'iga shu teshik orqali kiradi.', x: '85%', y: '60%', category: 'Anatomy' },
      { id: 'gill', label: 'Lamelar Jabralar', desc: 'Gaz almashinuvi va mikroskopik oziqa zarralarini tutib qolish filtri.', x: '60%', y: '50%', category: 'Physiology' },
      { id: 'adductor', label: 'Yopuvchi Muskul', desc: 'Pallalarni bir-biriga mahkam qisib turuvchi yuqori tonusli muskul.', x: '25%', y: '35%', category: 'Anatomy' },
      { id: 'gonad', label: 'Reproduktiv Zona', desc: 'Jinsiy hujayralar shakllanadigan va rivojlanadigan visseral qism.', x: '45%', y: '45%', category: 'System' }
    ]
  },
  SLUG: {
    name: "Deroceras Reticulatum",
    subtitle: "Reduksiyalangan Struktura Tahlili",
    parts: [
      { id: 'mantle', label: 'Mantiya Qalqoni', desc: 'Ichki organlarni himoya qiluvchi qalinlashgan teri qatlami.', x: '35%', y: '35%', category: 'Anatomy' },
      { id: 'pneu', label: 'Nafas Teshigi', desc: 'Pnevmostom - o\'pka kamerasining tashqi muhit bilan aloqa nuqtasi.', x: '46%', y: '45%', category: 'Physiology' },
      { id: 'internal_shell', label: 'Ichki Chig\'anoq', desc: 'Mantiya ostida joylashgan rudimentar ohak plastinka.', x: '40%', y: '30%', category: 'Anatomy' },
      { id: 'tail', label: 'Kaudal Qism', desc: 'Shilliq ajratish bezlari yuqori zichlikda joylashgan tana uchi.', x: '85%', y: '70%', category: 'Anatomy' }
    ]
  }
};

const VisualizationView: React.FC = () => {
  const [selectedSpecimen, setSelectedSpecimen] = useState<SpecimenType>('SNAIL');
  const [mode, setMode] = useState<AnalysisMode>('STANDARD');
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [scanPos, setScanPos] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanPos((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const specimen = SPECIMENS[selectedSpecimen];
  const activePart = specimen.parts.find(p => p.id === hoveredPart);

  return (
    <div className="h-full overflow-hidden bg-[#0a0c10] text-slate-300 flex flex-col">
      {/* Top Navigation / Dashboard Header */}
      <header className="px-8 py-4 border-b border-white/5 flex items-center justify-between bg-[#0d1117]/80 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-500">
            <Monitor className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-black text-white tracking-tight uppercase">Virtual Lab <span className="text-emerald-500">v2.0</span></h1>
            <div className="flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Skaner Faol: Biometrik Tahlil</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-black/40 p-1 rounded-xl border border-white/5">
          {(Object.keys(SPECIMENS) as SpecimenType[]).map((type) => (
            <button
              key={type}
              onClick={() => { setSelectedSpecimen(type); setHoveredPart(null); }}
              className={`px-4 py-2 rounded-lg text-[10px] font-black transition-all uppercase tracking-widest ${
                selectedSpecimen === type ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Control Panel */}
        <aside className="w-80 border-r border-white/5 p-6 flex flex-col gap-6 bg-[#0d1117]/50">
          <section>
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Tahlil Rejimi</h3>
            <div className="grid grid-cols-1 gap-2">
              {[
                { id: 'STANDARD', label: 'Standart', icon: Scan, desc: 'Tashqi morfologiya' },
                { id: 'XRAY', label: 'Rentgen', icon: Zap, desc: 'Skelet va chig\'anoq' },
                { id: 'THERMAL', label: 'Termal', icon: Thermometer, desc: 'Energiya almashinuvi' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as AnalysisMode)}
                  className={`p-4 rounded-2xl border text-left transition-all group ${
                    mode === m.id 
                    ? 'bg-emerald-500/10 border-emerald-500/50 text-white' 
                    : 'bg-white/2 border-white/5 text-slate-500 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <m.icon className={`w-4 h-4 ${mode === m.id ? 'text-emerald-500' : 'text-slate-500'}`} />
                    <span className="font-bold text-xs uppercase tracking-wider">{m.label}</span>
                  </div>
                  <p className="text-[9px] opacity-60 font-medium pl-7">{m.desc}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="flex-1">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Datchiklar</h3>
            <div className="space-y-4">
              {[
                { label: 'Namlik', val: '84%', icon: Wind, color: 'text-blue-400' },
                { label: 'Yurak Urib Turishi', val: '32 bpm', icon: Activity, color: 'text-rose-500' },
                { label: 'Mo\'ljallangan Yosh', val: '2.4 y', icon: History, color: 'text-amber-500' }
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/5">
                  <div className="flex items-center gap-3">
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-[10px] font-bold text-slate-400">{stat.label}</span>
                  </div>
                  <span className="text-[11px] font-black text-white">{stat.val}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
            <p className="text-[10px] text-emerald-500 font-bold leading-relaxed">
              Virtual mikroskop tahlili natijasida olingan real-vaqt ma'lumotlari.
            </p>
          </div>
        </aside>

        {/* Main Scanner View */}
        <main className="flex-1 relative p-12 flex items-center justify-center">
          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          
          {/* Scanning Line */}
          <div 
            className="absolute left-0 w-full h-[2px] bg-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.5)] z-10 pointer-events-none transition-all duration-200"
            style={{ top: `${scanPos}%` }}
          />

          <div className="relative w-full max-w-4xl aspect-[16/9] bg-[#0d1117] rounded-[4rem] border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden group">
            {/* Specimen Render */}
            <div className={`relative w-full h-full p-20 transition-all duration-700 ${mode === 'XRAY' ? 'brightness-125 saturate-0' : mode === 'THERMAL' ? 'hue-rotate-[240deg] contrast-150' : ''}`}>
              {selectedSpecimen === 'SNAIL' && (
                <svg viewBox="0 0 800 450" className="w-full h-full drop-shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  {/* Generic Snail SVG structure */}
                  <path d="M100,380 Q100,320 250,320 T600,380 L100,380 Z" fill={mode === 'XRAY' ? 'rgba(16,185,129,0.1)' : '#1a1f26'} stroke="#34d399" strokeWidth="2" />
                  <path d="M350,250 Q450,50 650,150 Q750,250 650,350 Q550,450 400,350 Q250,250 400,150 Q550,50 700,220" fill="none" stroke="#059669" strokeWidth={mode === 'XRAY' ? '8' : '4'} opacity={mode === 'XRAY' ? '1' : '0.6'} />
                  <line x1="180" y1="240" x2="140" y2="160" stroke="#10b981" strokeWidth="3" />
                  <circle cx="140" cy="160" r="5" fill="#10b981" />
                  <line x1="210" y1="240" x2="200" y2="140" stroke="#10b981" strokeWidth="3" />
                  <circle cx="200" cy="140" r="7" fill="#10b981" />
                </svg>
              )}
              {selectedSpecimen === 'BIVALVE' && (
                <svg viewBox="0 0 800 450" className="w-full h-full drop-shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <path d="M150,225 Q150,50 400,50 T650,225 Q650,400 400,400 T150,225" fill={mode === 'XRAY' ? 'rgba(16,185,129,0.1)' : '#1a1f26'} stroke="#34d399" strokeWidth="2" />
                  <path d="M200,225 Q200,100 400,100 T600,225" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="10,5" />
                </svg>
              )}
              {selectedSpecimen === 'SLUG' && (
                <svg viewBox="0 0 800 450" className="w-full h-full drop-shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <path d="M100,300 Q100,200 250,220 Q400,230 700,300 L100,300 Z" fill={mode === 'XRAY' ? 'rgba(16,185,129,0.1)' : '#1a1f26'} stroke="#34d399" strokeWidth="2" />
                  <rect x="250" y="220" width="200" height="40" rx="20" fill="rgba(16,185,129,0.2)" stroke="#10b981" />
                </svg>
              )}
            </div>

            {/* Hotspots */}
            {specimen.parts.map((part) => (
              <button
                key={part.id}
                style={{ left: part.x, top: part.y }}
                onMouseEnter={() => setHoveredPart(part.id)}
                className={`absolute w-8 h-8 -ml-4 -mt-4 rounded-full border border-white/20 flex items-center justify-center transition-all z-20 overflow-visible ${
                  hoveredPart === part.id ? 'bg-emerald-500 scale-125 ring-8 ring-emerald-500/20' : 'bg-black/60 hover:bg-emerald-500/40'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${hoveredPart === part.id ? 'bg-white' : 'bg-emerald-500'} animate-pulse`} />
                {hoveredPart === part.id && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-emerald-500 text-black font-black text-[9px] uppercase tracking-widest rounded-full shadow-lg">
                    {part.label}
                  </div>
                )}
              </button>
            ))}

            {/* Viewport UI Decor */}
            <div className="absolute top-10 left-10 flex flex-col gap-1">
              <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">{specimen.name}</span>
              <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{specimen.subtitle}</span>
            </div>
            
            <div className="absolute bottom-10 right-10 flex gap-4">
              <div className="w-12 h-12 bg-black/60 rounded-xl border border-white/10 flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          </div>
        </main>

        {/* Right Info Panel */}
        <aside className="w-96 border-l border-white/5 p-8 flex flex-col gap-8 bg-[#0d1117]/50">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                <Search className="w-4 h-4 text-emerald-500" />
              </div>
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Tahlil Ma'lumotnomasi</h3>
            </div>

            {activePart ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-1">
                  <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest px-2 py-1 bg-emerald-500/10 rounded-md">
                    {activePart.category}
                  </span>
                  <h4 className="text-2xl font-black text-white leading-tight mt-2">{activePart.label}</h4>
                </div>
                <div className="h-[2px] w-12 bg-emerald-500 rounded-full" />
                <p className="text-sm text-slate-400 leading-relaxed font-medium">
                  {activePart.desc}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Status</p>
                    <p className="text-xs font-black text-emerald-500">OPTIMAL</p>
                  </div>
                  <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                    <p className="text-[8px] font-bold text-slate-500 uppercase mb-1">Aktivlik</p>
                    <p className="text-xs font-black text-white">NORMAL</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-20 px-8 gap-4 opacity-30">
                <Target className="w-12 h-12 text-slate-500" />
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
                  Interaktiv nuqtalarni tanlang <br/> batafsil tahlil uchun
                </p>
              </div>
            )}
          </div>

          <div className="mt-auto space-y-4">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Tizim Xabarlari</h4>
            <div className="bg-black/40 rounded-2xl p-4 border border-white/5 space-y-2">
              <div className="flex items-center gap-2 text-[9px]">
                <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                <span className="text-slate-500">[SYSTEM]</span>
                <span className="text-slate-300">Skanner tayyor</span>
              </div>
              <div className="flex items-center gap-2 text-[9px]">
                <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                <span className="text-slate-500">[INFO]</span>
                <span className="text-slate-300">Specimen: {selectedSpecimen} aniqlandi</span>
              </div>
              <div className="flex items-center gap-2 text-[9px]">
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-500">[ANALYSIS]</span>
                <span className="text-slate-300">Optik oqim barqaror</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Bottom Status Bar */}
      <footer className="px-8 py-3 border-t border-white/5 bg-black flex items-center justify-between shrink-0">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-emerald-500" />
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">CPU: 12%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="w-3 h-3 text-emerald-500" />
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">MEM: 1.2GB</span>
          </div>
        </div>
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">GDPI Bio-Informatics Lab © 2025</p>
      </footer>
    </div>
  );
};

export default VisualizationView;
