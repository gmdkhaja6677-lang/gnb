import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

interface FloatingAiButtonProps {
  onClick: () => void;
}

export const FloatingAiButton: React.FC<FloatingAiButtonProps> = ({ onClick }) => {
  return (
    <button
      id="floating-ai-help-btn"
      onClick={onClick}
      className="fixed bottom-6 right-6 z-40 flex items-center space-x-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-4 py-3.5 rounded-full shadow-2xl shadow-cyan-600/40 border-2 border-white/20 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
      title="Ask GNB AI Concierge (Gemini)"
    >
      <div className="relative">
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
        </div>
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full" />
      </div>

      <div className="text-left pr-1">
        <p className="text-xs font-black uppercase tracking-wider leading-none">CHAT HELP</p>
        <p className="text-[10px] text-cyan-100 font-medium">Ask Gemini AI</p>
      </div>
    </button>
  );
};
