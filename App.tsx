
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import HomeView from './components/HomeView';
import CourseView from './components/CourseView';
import ChatView from './components/ChatView';
import QuizView from './components/QuizView';
import ReferencesView from './components/ReferencesView';
import MollusksView from './components/MollusksView';
import { ViewState, Course } from './types';
import { User } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const handleCourseSelect = (course: Course) => {
    setSelectedCourse(course);
    setView(ViewState.COURSE);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <HomeView onCourseSelect={handleCourseSelect} />;
      case ViewState.COURSE:
        return selectedCourse ? (
          <CourseView 
            course={selectedCourse} 
            onBack={() => setView(ViewState.HOME)} 
          />
        ) : (
          <HomeView onCourseSelect={handleCourseSelect} />
        );
      case ViewState.CHAT:
        return <ChatView />;
      case ViewState.QUIZ:
        return <QuizView />;
      case ViewState.REFERENCES:
        return <ReferencesView />;
      case ViewState.MOLLUSKS:
        return <MollusksView />;
      default:
        return <HomeView onCourseSelect={handleCourseSelect} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar currentView={currentView} setView={setView} />
      <main className="flex-1 overflow-hidden h-full relative flex flex-col">
        {/* Top Right Author Badge - Floating for branding */}
        {currentView !== ViewState.COURSE && currentView !== ViewState.CHAT && (
          <div className="absolute top-6 right-8 z-30 pointer-events-none md:pointer-events-auto">
            <div className="bg-white/80 backdrop-blur-md border border-slate-200 px-4 py-2.5 rounded-2xl shadow-xl shadow-slate-200/50 flex items-center gap-3 transition-all hover:scale-105">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <User className="w-5 h-5" />
              </div>
              <div className="pr-1">
                <p className="text-[13px] font-extrabold text-slate-900 leading-none">Z.M. Maxmudjonov</p>
                <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-1">Kurs muallifi</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex-1 overflow-hidden relative">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
