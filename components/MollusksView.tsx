
import React, { useState, useEffect, useCallback } from 'react';
import { Shell, Waves, Sparkles, X, ZoomIn, Camera, Info, ExternalLink, FileText, LayoutGrid, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const SPECIMEN_GALLERY = [
  {
    id: 1,
    title: "Mox va Tuproqdagi Quruqlik Mollyuskasi",
    category: "Dala Tadqiqoti",
    habitat: "Nam tuproq va mox, Zomin tog'lari",
    url: "https://images.unsplash.com/photo-1533130831688-644788195e4b?auto=format&fit=crop&q=80&w=1200",
    desc: "Tabiiy muhitda, moxlar orasida faol harakatlanayotgan quruqlik mollyuskasi. Bu namunada chig'anoqning spiral tuzilishi va pigmentatsiyasi yaqqol ko'rinib turibdi."
  },
  {
    id: 2,
    title: "Toshli Biotopdagi Shilliqurt (Field Specimen)",
    category: "Ekologiya",
    habitat: "Toshloq adirlar, Sangardak",
    url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200",
    desc: "Toshlar orasida quyosh nurlaridan panoh topgan mollyuska. Ularning hayot tarzi asosan namlik yuqori bo'lgan va soyali joylar bilan bog'liq."
  },
  {
    id: 3,
    title: "Qumloq Hududdagi Chig'anoq Namunasi",
    category: "Konxologiya",
    habitat: "Sayoz suv havzasi qirg'og'i",
    url: "https://images.unsplash.com/photo-1505322101000-19457cff526d?auto=format&fit=crop&q=80&w=1200",
    desc: "Qumloq muhitda uchraydigan chig'anoq namunasi. Bu turlar ko'pincha suv havzalari yaqinida yoki qirg'oq zonalarida hayot kechiradi."
  },
  {
    id: 4,
    title: "Oqish Rangli Adir Mollyuskasi",
    category: "Morfologiya",
    habitat: "Quruq o'tloq, Bo'stonliq",
    url: "https://images.unsplash.com/photo-1621510200239-01314945325b?auto=format&fit=crop&q=80&w=1200",
    desc: "O'zbekistonning adir mintaqalariga xos bo'lgan, o'simlik qoldiqlari orasida topilgan oqish rangli chig'anoqlar."
  },
  {
    id: 5,
    title: "Laboratoriya Tahlili: Chig'anoq Tuzilishi",
    category: "Laboratoriya",
    habitat: "GDPI Bio-Lab",
    url: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&q=80&w=1200",
    desc: "Namuna o'lchamlarini (balandlik va kenglik) qo'lda o'rganish jarayoni. Voyaga yetgan turlarning chig'anoq o'lchami muhim sistematik ko'rsatkichdir."
  }
];

const MollusksView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'DOC' | 'GALLERY'>('DOC');
  const [selectedImage, setSelectedImage] = useState<typeof SPECIMEN_GALLERY[0] | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === SPECIMEN_GALLERY.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? SPECIMEN_GALLERY.length - 1 : prev - 1));
  };

  useEffect(() => {
    let interval: number;
    if (isAutoPlaying && activeTab === 'GALLERY') {
      interval = window.setInterval(nextSlide, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, activeTab, nextSlide]);

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Dynamic Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-6 flex flex-col md:flex-row md:items-center justify-between shrink-0 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Mollyuskalar <span className="text-emerald-600">O'quv Materiallari</span>
          </h1>
          <p className="text-sm text-slate-500 font-medium">Interaktiv qo'llanma va vizual arxiv</p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-sm">
          <button
            onClick={() => setActiveTab('DOC')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'DOC' 
                ? 'bg-white text-emerald-600 shadow-md' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <FileText className="w-4 h-4" /> Qo'llanma
          </button>
          <button
            onClick={() => setActiveTab('GALLERY')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'GALLERY' 
                ? 'bg-white text-emerald-600 shadow-md' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <LayoutGrid className="w-4 h-4" /> Galereya
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden relative">
        {activeTab === 'DOC' ? (
          <div className="h-full w-full p-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="w-full h-full bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-200 overflow-hidden relative group">
              <iframe
                src="https://drive.google.com/file/d/18mprQBnR74B3RMeSxPSQPgOB9o8vtYVx/preview"
                className="w-full h-full border-none"
                allow="autoplay"
                title="Mollyuskalar Qo'llanmasi"
              ></iframe>
              
              <a 
                href="https://drive.google.com/file/d/18mprQBnR74B3RMeSxPSQPgOB9o8vtYVx/view?usp=drive_link" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute bottom-8 right-8 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl hover:bg-emerald-600 transition-all flex items-center gap-3 group/btn z-20"
              >
                <span className="text-xs font-black uppercase tracking-widest hidden group-hover/btn:block animate-in slide-in-from-right-2">Hujjatni ochish</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col p-8 md:p-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                      <Camera className="w-6 h-6" />
                  </div>
                  <div>
                      <h2 className="text-2xl font-black text-slate-900">Vizual Arxiv</h2>
                      <p className="text-slate-500 text-sm font-medium">Real namunalar va dala tadqiqotlari tasvirlari</p>
                  </div>
                </div>
                <div className="hidden md:flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                   <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> Auto-play faol
                </div>
              </div>

              {/* Specimen Carousel */}
              <div 
                className="relative flex-1 min-h-[500px] bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-400/20 group"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                {/* Carousel Slides */}
                <div className="absolute inset-0 flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                  {SPECIMEN_GALLERY.map((item) => (
                    <div key={item.id} className="w-full h-full shrink-0 relative">
                      <img 
                        src={item.url} 
                        alt={item.title} 
                        className="w-full h-full object-cover opacity-80"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                      
                      {/* Slide Content */}
                      <div className="absolute bottom-12 left-12 right-12 md:bottom-20 md:left-20 md:right-20">
                         <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-600/20 backdrop-blur-md border border-emerald-500/30 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-6">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            {item.category}
                         </div>
                         <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-4 leading-none">
                            {item.title}
                         </h3>
                         <div className="flex items-center gap-2 text-slate-300 font-bold text-sm mb-8">
                            <MapPin className="w-4 h-4 text-emerald-500" />
                            {item.habitat}
                         </div>
                         <p className="text-slate-400 text-lg max-w-2xl leading-relaxed mb-10 hidden md:block italic">
                            "{item.desc}"
                         </p>
                         <button 
                            onClick={() => setSelectedImage(item)}
                            className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all flex items-center gap-3 shadow-xl"
                         >
                            <ZoomIn className="w-4 h-4" /> Batafsil ko'rish
                         </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation Buttons */}
                <button 
                  onClick={prevSlide}
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-30"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={nextSlide}
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all opacity-0 group-hover:opacity-100 z-30"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Indicators */}
                <div className="absolute bottom-10 right-12 md:right-20 flex gap-2 z-30">
                  {SPECIMEN_GALLERY.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 transition-all duration-300 rounded-full ${
                        currentSlide === idx ? 'w-10 bg-emerald-500' : 'w-3 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Malakologiya Dala Arxivlari v1.5</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Viewer */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
          <div 
            className="absolute inset-0 bg-slate-900/95 backdrop-blur-xl" 
            onClick={() => setSelectedImage(null)}
          />
          <div className="relative bg-white rounded-[3.5rem] overflow-hidden max-w-5xl w-full flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="md:w-3/5 h-[40vh] md:h-[60vh]">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:w-2/5 p-10 md:p-14 flex flex-col justify-center">
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-10 right-10 p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition-all hover:rotate-90"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest mb-4">
                {selectedImage.category}
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-6 leading-tight">
                {selectedImage.title}
              </h2>
              <div className="flex items-center gap-2 text-slate-400 font-bold text-xs uppercase tracking-widest mb-6">
                 <MapPin className="w-4 h-4" /> {selectedImage.habitat}
              </div>
              <p className="text-slate-600 leading-relaxed text-lg mb-8 font-medium italic">
                "{selectedImage.desc}"
              </p>
              
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex gap-4 items-center">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-emerald-600">
                    <Shell className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-slate-900">Laboratoriya Namunasi</h4>
                    <p className="text-[11px] text-slate-400 font-medium">Batafsil tahlil uchun qo'llanma bo'limiga o'ting.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer / Status */}
      <footer className="bg-white border-t border-slate-200 px-8 py-4 flex items-center justify-center shrink-0">
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> 
            Digital malakologiya platformasi v1.2
          </div>
      </footer>
    </div>
  );
};

export default MollusksView;
