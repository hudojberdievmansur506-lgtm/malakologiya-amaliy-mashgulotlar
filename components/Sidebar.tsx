
import React from 'react';
import { Brain, MessageSquare, ChevronRight, Shell, Library, LayoutDashboard, Waves } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: ViewState.HOME, label: 'Mashg\'ulotlar', icon: LayoutDashboard },
    { id: ViewState.MOLLUSKS, label: 'Mollyuskalar', icon: Waves },
    { id: ViewState.QUIZ, label: 'Test Sinovlari', icon: Brain },
    { id: ViewState.REFERENCES, label: 'Adabiyotlar', icon: Library },
    { id: ViewState.CHAT, label: 'AI Laborant', icon: MessageSquare },
  ];

  return (
    <div className="w-72 bg-white border-r border-slate-200 h-full flex flex-col z-20">
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-600 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <Shell className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 tracking-tight leading-none">Mollyuska</h1>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-1">GDPI</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1.5">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Asosiy Menyu</div>
        {menuItems.map((item) => {
          const isActive = currentView === item.id || (currentView === ViewState.COURSE && item.id === ViewState.HOME);
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                isActive 
                  ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3.5 z-10">
                <Icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-900'}`} />
                <span className="font-semibold text-[15px]">{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4 text-emerald-400 z-10" />}
            </button>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <Shell className="w-20 h-20 text-emerald-900" />
          </div>
          <h4 className="text-emerald-900 font-bold text-sm relative z-10">Z.M. Maxmudjonov</h4>
          <p className="text-emerald-700 text-[11px] font-medium relative z-10 opacity-80">Kurs muallifi</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
