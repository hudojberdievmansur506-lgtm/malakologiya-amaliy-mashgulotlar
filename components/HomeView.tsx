
import React from 'react';
import { COURSES } from '../constants';
import { Course } from '../types';
import { BookOpen, Clock, Brain, Shell, Waves, Snail, ArrowUpRight } from 'lucide-react';

interface HomeViewProps {
  onCourseSelect: (course: Course) => void;
}

const iconMap: Record<string, React.FC<any>> = {
  'Shell': Shell,
  'Snail': Snail,
  'Waves': Waves,
  'Octopus': Brain, 
  'BookOpen': BookOpen
};

const HomeView: React.FC<HomeViewProps> = ({ onCourseSelect }) => {
  return (
    <div className="h-full overflow-y-auto bg-[#fdfdfd]">
      {/* Modern Hero Section */}
      <div className="relative overflow-hidden bg-white pt-16 pb-24 px-8 border-b border-slate-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-emerald-50/50 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Interaktiv O'quv Qo'llanma
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-[1.1]">
            Malakologiya Fanining <br/>
            <span className="text-emerald-600">Amaliy Dunyosi</span>
          </h1>
          
          <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
            Mollyuskalar olamini chuqur o'rganish uchun mo'ljallangan zamonaviy amaliy mashg'ulotlar va laboratoriya ishlari platformasi.
          </p>
        </div>
      </div>

      {/* Course Grid */}
      <div className="max-w-5xl mx-auto px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">O'quv Modullari</h2>
            <p className="text-slate-500 text-sm mt-1">Barcha mavzular va laboratoriya ishlari</p>
          </div>
          <div className="flex gap-2">
             <span className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:border-emerald-500 hover:text-emerald-600 transition-all cursor-pointer shadow-sm">Barchasi</span>
             <span className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-400 hover:border-emerald-500 hover:text-emerald-600 transition-all cursor-pointer shadow-sm">Amaliyot</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {COURSES.map((course, idx) => {
            const Icon = iconMap[course.icon] || BookOpen;
            return (
              <div 
                key={course.id}
                onClick={() => onCourseSelect(course)}
                className="group relative bg-white rounded-[2.5rem] p-8 border border-slate-100 hover:border-emerald-100 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all duration-500 cursor-pointer overflow-hidden"
              >
                {/* Subtle background number */}
                <span className="absolute -right-4 -bottom-8 text-[120px] font-black text-slate-50 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-500 group-hover:-translate-y-4 transition-transform">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 group-hover:bg-emerald-50 transition-colors">
                      <span className="text-[11px] font-bold text-slate-500 group-hover:text-emerald-600">
                        {course.lessons.length} TA MAVZU
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors mb-4 line-clamp-2">
                    {course.title}
                  </h3>
                  
                  <p className="text-slate-500 text-sm leading-relaxed mb-8 line-clamp-2 group-hover:text-slate-600 transition-colors">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span>AMALIYOT</span>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-emerald-600 group-hover:border-emerald-600 group-hover:translate-x-1 transition-all">
                      <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-white" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Branding */}
      <footer className="py-20 px-8 text-center border-t border-slate-100">
          <Shell className="w-10 h-10 text-emerald-200 mx-auto mb-6" />
          <p className="text-slate-300 text-xs">© 2025 GDPI Aniq va Tabiiy fanlar fakulteti. Kurs muallifi: Z.M. Maxmudjonov</p>
      </footer>
    </div>
  );
};

export default HomeView;
