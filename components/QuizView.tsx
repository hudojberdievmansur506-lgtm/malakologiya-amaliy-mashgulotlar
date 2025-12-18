
import React, { useState } from 'react';
import { generateQuiz } from '../services/geminiService';
import { QuizQuestion } from '../types';
import { STATIC_QUIZ_QUESTIONS } from '../constants';
import { Brain, CheckCircle2, XCircle, RefreshCw, Loader2, Trophy, ArrowRight, BookOpen, Sparkles, ChevronLeft } from 'lucide-react';

const QuizView: React.FC = () => {
  const [viewState, setViewState] = useState<'MENU' | 'AI_GENERATION' | 'QUIZ_ACTIVE'>('MENU');
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStartStaticQuiz = () => {
    setQuestions(STATIC_QUIZ_QUESTIONS);
    setTopic("Umumiy Nazorat Testlari");
    setViewState('QUIZ_ACTIVE');
    setIsSubmitted(false);
    setUserAnswers({});
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setIsSubmitted(false);
    setUserAnswers({});
    setQuestions([]);
    
    try {
      const quiz = await generateQuiz(topic);
      if (quiz && quiz.length > 0) {
          setQuestions(quiz);
          setViewState('QUIZ_ACTIVE');
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswerSelect = (qIndex: number, optIndex: number) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [qIndex]: optIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.correctAnswerIndex) score++;
    });
    return score;
  };

  const resetQuiz = () => {
      setViewState('MENU');
      setQuestions([]);
      setTopic('');
      setUserAnswers({});
      setIsSubmitted(false);
  }

  // --- RENDER: MENU ---
  if (viewState === 'MENU') {
      return (
        <div className="h-full flex flex-col items-center justify-center p-8 bg-white overflow-hidden relative">
            <div className="absolute inset-0 bg-slate-50 pointer-events-none" />
            <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-emerald-50 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="max-w-4xl w-full relative z-10 text-center space-y-12">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-500 text-xs font-bold uppercase tracking-widest shadow-sm">
                        Bilim Sinovi
                    </div>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
                        Bilimingizni <br/> <span className="text-emerald-600">Sinab Ko'ring</span>
                    </h1>
                </div>

                <div className="flex justify-center px-4">
                    <button 
                        onClick={handleStartStaticQuiz}
                        className="group bg-white p-10 rounded-[3rem] border border-slate-100 hover:border-emerald-400 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-500 text-left flex flex-col gap-6 max-w-md w-full"
                    >
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm">
                            <BookOpen className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-3">Tayyor Testlar</h3>
                            <p className="text-slate-500 leading-relaxed text-[15px]">
                                Malakologiya fani kursiga oid standart nazorat savollari.
                            </p>
                        </div>
                        <div className="mt-auto pt-4 flex items-center gap-2 text-emerald-600 font-bold text-sm">
                          Boshlash <ArrowRight className="w-4 h-4" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
      );
  }

  // --- RENDER: AI GENERATION INPUT ---
  if (viewState === 'AI_GENERATION') {
      return (
        <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-50 overflow-hidden relative">
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-100/30 rounded-full blur-[100px]" />
            <div className="max-w-xl w-full text-center space-y-10 relative z-10">
                <div className="w-24 h-24 bg-white rounded-[2.5rem] shadow-2xl shadow-emerald-500/10 flex items-center justify-center mx-auto mb-10 transform rotate-12">
                    <Brain className="w-12 h-12 text-emerald-600" />
                </div>
                
                <div className="space-y-4">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mavzuni Kiriting</h1>
                    <p className="text-slate-500 font-medium">AI siz uchun maxsus 3 ta test savolini tuzib beradi.</p>
                </div>

                <div className="bg-white p-3 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex gap-3">
                    <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Masalan: 'Gastropoda anatomiyasi'"
                    className="flex-1 border-none focus:ring-0 text-slate-800 placeholder-slate-400 px-6 font-semibold"
                    onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
                    />
                    <button
                    onClick={handleGenerate}
                    disabled={!topic.trim() || isLoading}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white px-8 py-4 rounded-[1.5rem] font-bold transition-all flex items-center gap-3 shadow-lg shadow-emerald-500/20 active:scale-95"
                    >
                    {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Boshlash <ArrowRight className="w-5 h-5" /></>}
                    </button>
                </div>

                <button 
                    onClick={() => setViewState('MENU')}
                    className="flex items-center gap-2 mx-auto text-slate-400 hover:text-slate-900 font-bold text-xs uppercase tracking-widest transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" /> Orqaga Qaytish
                </button>
            </div>
        </div>
      );
  }

  // --- RENDER: ACTIVE QUIZ ---
  const score = calculateScore();

  return (
    <div className="h-full overflow-y-auto bg-[#fafbfc] p-6 md:p-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <div className="flex items-center gap-4">
                <button 
                    onClick={resetQuiz} 
                    className="w-12 h-12 flex items-center justify-center bg-white border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all shadow-sm text-slate-400 hover:text-slate-900"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 capitalize tracking-tight">{topic}</h2>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Savollar: {questions.length}</p>
                </div>
            </div>
            
            {isSubmitted && (
                <div className="flex items-center gap-3 px-6 py-3 bg-white border-2 border-emerald-100 text-emerald-700 rounded-3xl font-black shadow-lg shadow-emerald-500/5">
                    <Trophy className="w-6 h-6" />
                    <span className="text-xl">{score} / {questions.length}</span>
                </div>
            )}
        </div>

        <div className="space-y-8">
          {questions.map((q, qIndex) => {
            const isCorrect = userAnswers[qIndex] === q.correctAnswerIndex;
            
            return (
              <div key={qIndex} className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-slate-50" />
                
                <h3 className="text-xl font-bold text-slate-900 mb-8 flex gap-4 leading-relaxed">
                    <span className="text-emerald-500 font-black">0{qIndex + 1}.</span>
                    {q.question}
                </h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {q.options.map((opt, optIndex) => {
                    let className = "w-full p-6 rounded-[1.5rem] border-2 text-left transition-all flex items-center justify-between group relative ";
                    
                    if (isSubmitted) {
                      if (optIndex === q.correctAnswerIndex) {
                        className += "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-lg shadow-emerald-500/5";
                      } else if (userAnswers[qIndex] === optIndex) {
                        className += "bg-red-50 border-red-500 text-red-800";
                      } else {
                        className += "bg-white border-slate-50 text-slate-400 opacity-50";
                      }
                    } else {
                      if (userAnswers[qIndex] === optIndex) {
                        className += "bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-900/10 transform -translate-y-1";
                      } else {
                        className += "bg-slate-50 border-slate-50 hover:bg-white hover:border-slate-200 text-slate-600 hover:shadow-md";
                      }
                    }

                    return (
                      <button
                        key={optIndex}
                        onClick={() => handleAnswerSelect(qIndex, optIndex)}
                        disabled={isSubmitted}
                        className={className}
                      >
                        <span className="font-bold text-[15px]">{opt}</span>
                        {isSubmitted && optIndex === q.correctAnswerIndex && <CheckCircle2 className="w-6 h-6 text-emerald-600" />}
                        {isSubmitted && userAnswers[qIndex] === optIndex && optIndex !== q.correctAnswerIndex && <XCircle className="w-6 h-6 text-red-500" />}
                      </button>
                    );
                  })}
                </div>

                {isSubmitted && q.explanation && (
                  <div className="mt-8 p-6 bg-slate-50 rounded-[1.5rem] text-[14px] leading-relaxed text-slate-600 border border-slate-100">
                    <div className="flex items-center gap-2 mb-2 font-black text-slate-900 uppercase tracking-widest text-[10px]">
                      <Sparkles className="w-4 h-4 text-emerald-500" /> Tushuntirish
                    </div>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center gap-6 pb-20">
            {!isSubmitted ? (
                <button
                    onClick={() => setIsSubmitted(true)}
                    disabled={Object.keys(userAnswers).length !== questions.length}
                    className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white px-12 py-5 rounded-[2rem] font-black text-lg shadow-2xl shadow-emerald-500/20 transition-all active:scale-95"
                >
                    Testni Yakunlash
                </button>
            ) : (
                <button
                    onClick={resetQuiz}
                    className="bg-slate-900 hover:bg-slate-800 text-white px-12 py-5 rounded-[2rem] font-black text-lg transition-all flex items-center gap-3 shadow-2xl shadow-slate-900/10 active:scale-95"
                >
                    <RefreshCw className="w-6 h-6" />
                    Bosh Sahifaga Qaytish
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default QuizView;
