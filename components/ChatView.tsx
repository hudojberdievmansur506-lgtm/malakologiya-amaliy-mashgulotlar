
import React, { useState, useRef, useEffect } from 'react';
/* Added missing Brain and Library imports */
import { Send, Bot, User, Loader2, Sparkles, Shell, Brain, Library } from 'lucide-react';
import { Message } from '../types';
import { sendMessageToGemini } from '../services/geminiService';

const ChatView: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Assalomu alaykum! Men Malakologiya fanidan sizning yordamchingizman. Mollyuskalar anatomiyasi, sistematikasi yoki amaliy mashg'ulotlar bo'yicha qanday savollaringiz bor?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      text: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(messages, userMessage.text);
      const botMessage: Message = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Premium Header */}
      <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between glass sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-100">
                <Bot className="w-6 h-6" />
            </div>
            <div className="absolute -right-1 -bottom-1 w-4 h-4 bg-green-500 border-4 border-white rounded-full"></div>
          </div>
          <div>
              <h2 className="font-bold text-slate-900 text-lg">AI Laborant</h2>
              <div className="flex items-center gap-2">
                <span className="flex h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tizim Online</span>
              </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
            <Sparkles className="w-5 h-5 text-emerald-600" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-8 py-10 space-y-10 bg-[#fafbfc]">
        <div className="max-w-4xl mx-auto space-y-10">
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            return (
              <div key={index} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-5 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                    isUser ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white'
                  }`}>
                    {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                  </div>
                  
                  <div className={`relative p-6 rounded-[2rem] ${
                    isUser 
                      ? 'bg-slate-900 text-white rounded-tr-none' 
                      : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none shadow-xl shadow-slate-200/40'
                  }`}>
                    <div className="prose prose-sm max-w-none">
                      <p className="whitespace-pre-wrap text-[15px] leading-relaxed font-medium">
                        {msg.text}
                      </p>
                    </div>
                    <div className={`mt-4 text-[10px] font-bold uppercase tracking-widest opacity-50 text-right ${isUser ? 'text-slate-200' : 'text-slate-400'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-5 max-w-[80%]">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shrink-0 text-white shadow-lg">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white p-6 rounded-[2rem] rounded-tl-none border border-slate-100 shadow-xl shadow-slate-200/40 flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
                      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Fikrlashmoqda...</span>
                  </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-8 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          <div className="relative flex items-end gap-3 bg-slate-50 p-3 rounded-[2rem] border-2 border-transparent focus-within:border-emerald-500 focus-within:bg-white focus-within:shadow-2xl focus-within:shadow-emerald-500/10 transition-all duration-300">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Malakologiya haqida so'rang..."
              className="w-full bg-transparent border-none focus:ring-0 text-slate-800 placeholder-slate-400 font-medium resize-none max-h-40 p-3 text-[15px]"
              rows={1}
              style={{ minHeight: '48px' }}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="p-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white rounded-2xl transition-all shadow-lg shadow-emerald-500/20 active:scale-95 shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 opacity-50">
             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <Shell className="w-3 h-3" /> Sistematika
             </div>
             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <Brain className="w-3 h-3" /> Anatomiya
             </div>
             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
               <Library className="w-3 h-3" /> Adabiyotlar
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatView;
