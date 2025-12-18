
import React, { useState } from 'react';
import { Course } from '../types';
import { ArrowLeft, Volume2, Loader2, Play, Pause, ImageIcon } from 'lucide-react';
import { narrateText } from '../services/audioService';

interface CourseViewProps {
  course: Course;
  onBack: () => void;
}

const CourseView: React.FC<CourseViewProps> = ({ course, onBack }) => {
  const [isNarrating, setIsNarrating] = useState(false);
  // Navigation elementlari olib tashlangani uchun, faqat birinchi dars (yoki PDF) ko'rsatiladi.
  const activeLesson = course.lessons[0];

  const handleNarrate = async () => {
    if (isNarrating) return;
    setIsNarrating(true);
    try {
      await narrateText(activeLesson.content);
    } catch (err) {
      alert("Audio narrationni yuklashda xatolik yuz berdi.");
    } finally {
      setIsNarrating(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-slate-900">{course.title}</h2>
            <p className="text-sm text-slate-500">{course.lessons.length} ta dars</p>
          </div>
        </div>

        {/* Audio Narration Action */}
        {!activeLesson.pdfUrl && (
          <button
            onClick={handleNarrate}
            disabled={isNarrating}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm ${
              isNarrating 
                ? 'bg-emerald-50 text-emerald-600' 
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-500/20'
            }`}
          >
            {isNarrating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                O'qilmoqda...
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                Darsni tinglash
              </>
            )}
          </button>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Content Area - Sidebar removed and width increased */}
        <div className="flex-1 overflow-y-auto bg-white p-4 md:p-6">
          <div className="max-w-[95%] mx-auto w-full h-full flex flex-col">
            
            {/* Visual Engagement Image */}
            {activeLesson.imageUrl && (
              <div className="mb-8 relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-emerald-500/10 group h-80 shrink-0">
                <img 
                  src={activeLesson.imageUrl} 
                  alt={activeLesson.title}
                  className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-10">
                  <div className="flex items-center gap-2 mb-2">
                    <ImageIcon className="w-4 h-4 text-emerald-400" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-100">Interaktiv Tasvir</span>
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight">{activeLesson.title}</h3>
                </div>
              </div>
            )}

            <div className="mb-4 flex items-center justify-between">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold tracking-wide uppercase">
                  Mashg'ulot Mazmuni
                </span>
                
                {activeLesson.pdfUrl && (
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-medium italic">
                    <Volume2 className="w-3 h-3" />
                    PDF formatidagi darslar uchun audio mavjud emas
                  </div>
                )}
            </div>
            
            {activeLesson.pdfUrl ? (
                <div className="flex-1 min-h-[600px] bg-slate-100 border border-slate-200 rounded-2xl overflow-hidden shadow-inner">
                    <iframe
                        src={activeLesson.pdfUrl}
                        className="w-full h-full"
                        allow="autoplay"
                        title="PDF Viewer"
                    ></iframe>
                </div>
            ) : (
                /* Simple Markdown Renderer simulation */
                <div className="prose prose-slate prose-lg max-w-none pb-20">
                    {activeLesson.content.split('\n').map((line, i) => {
                        if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold text-slate-900 mb-6">{line.replace('# ', '')}</h1>
                        if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-800 mt-8 mb-4">{line.replace('## ', '')}</h2>
                        if (line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-slate-600 mb-2">{line.replace('* ', '')}</li>
                        if (line.startsWith('1. ')) return <li key={i} className="ml-4 list-decimal text-slate-600 mb-2">{line.replace(/\d\.\s/, '')}</li>
                        if (line.startsWith('```')) return null; // Skip code fence
                        if (line.trim().length === 0) return <br key={i}/>;
                        
                        // Basic bold parsing
                        const parts = line.split(/(\*\*.*?\*\*)/g);
                        return (
                            <p key={i} className="text-slate-600 mb-4 leading-relaxed">
                                {parts.map((part, j) => {
                                    if (part.startsWith('**') && part.endsWith('**')) {
                                        return <strong key={j} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>
                                    }
                                    return part;
                                })}
                            </p>
                        )
                    })}
                </div>
            )}
            
            {/* Bottom floating play indicator if narrating */}
            {isNarrating && (
              <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-bottom-4">
                <div className="bg-slate-900/90 backdrop-blur-md text-white px-6 py-4 rounded-[2rem] shadow-2xl flex items-center gap-4 border border-white/10">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center animate-pulse">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Hozir eshitilmoqda</p>
                    <p className="text-sm font-medium opacity-80">Mashg'ulot tushuntirilmoqda...</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseView;
