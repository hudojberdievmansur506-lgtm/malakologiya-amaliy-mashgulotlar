
import React from 'react';
import { REFERENCES_LIST } from '../constants';
import { BookCopy, Library, Quote, ExternalLink } from 'lucide-react';

const ReferencesView: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto bg-[#fafbfc] p-8 md:p-16">
      <div className="max-w-5xl mx-auto">
        <header className="mb-20 text-center">
            <div className="w-20 h-20 bg-emerald-600 rounded-[2.5rem] flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-emerald-500/20">
                <Library className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Bibliografiya</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-xs">Akademik Manbalar va Adabiyotlar Ro'yxati</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {REFERENCES_LIST.map((ref, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-[2rem] border border-slate-100 hover:border-emerald-100 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5 flex gap-8 items-start relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-100 group-hover:bg-emerald-500 transition-colors" />
              
              <span className="flex-shrink-0 w-12 h-12 bg-slate-50 text-slate-400 font-black rounded-2xl flex items-center justify-center text-lg group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                {(index + 1).toString().padStart(2, '0')}
              </span>
              
              <div className="flex-1 space-y-4">
                <Quote className="w-6 h-6 text-slate-100 group-hover:text-emerald-50 transition-colors" />
                <p className="text-slate-700 leading-relaxed font-serif text-xl group-hover:text-slate-900 transition-colors">
                  {ref}
                </p>
                <div className="pt-4 flex items-center gap-2 text-[10px] font-black text-slate-300 uppercase tracking-widest group-hover:text-emerald-400 transition-colors">
                  <ExternalLink className="w-3 h-3" /> Manbani Tekshirish
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-slate-900 rounded-[3rem] border border-slate-800 flex flex-col md:flex-row items-center gap-8 text-center md:text-left relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
             <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-400 shrink-0">
                <BookCopy className="w-10 h-10" />
             </div>
             <div className="flex-1">
               <h3 className="text-white font-bold text-xl mb-2">Eslatma</h3>
               <p className="text-slate-400 leading-relaxed text-[15px]">
                  Ushbu ro'yxatdagi adabiyotlar O'zbekiston va O'rta Osiyo mollyuskalarini o'rganishda fundamental manbalar hisoblanadi. Talabalar mustaqil ta'lim jarayonida ushbu manbalardan foydalanishlari tavsiya etiladi.
               </p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default ReferencesView;
