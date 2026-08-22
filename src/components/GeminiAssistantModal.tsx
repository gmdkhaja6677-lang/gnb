import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  Loader2, 
  MapPin, 
  Clock, 
  Phone, 
  HelpCircle,
  Bus
} from 'lucide-react';
import { ChatMessage } from '../types';
import { TRAVEL_AGENCY_INFO } from '../data/travelData';

interface GeminiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRoute?: (from: string, to: string) => void;
}

const PRESET_QUESTIONS = [
  'What are the bus timings from Raichur & Bangalore?',
  'Where are the pickup points in Mantralayam & Adoni?',
  'What are the drop points in Bangalore?',
  'What is the ticket price and amenities on the bus?',
  'Tell me about Mantralayam Raghavendra Swamy Temple travel.',
];

export const GeminiAssistantModal: React.FC<GeminiAssistantModalProps> = ({
  isOpen,
  onClose,
  onSelectRoute,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      content: `Namaskara! I am your **GNB Unique Travels AI Assistant**.\n\nI can help you with daily bus timings (9:00 PM departures), exact pickup stops (**Mantralayam, Yemmiganur, Adoni, Bangalore**), ₹1,200 sleeper fare, or general travel inquiries. How can I assist you today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const sendMessage = async (textToSend?: string) => {
    const query = textToSend || inputValue.trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });

      const data = await response.json();
      const replyContent = data.reply || "I'm here to help with all your GNB Unique Travels queries.";

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `GNB Unique Travels operates daily 2+1 AC Sleeper buses between **Raichur and Bangalore** via Mantralayam, Yemmiganur, and Adoni (₹1,200/seat). For instant help, please call our Raichur helpline directly at **+91 9441226951**.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        id="gemini-assistant-dialog"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[650px] max-h-[90vh]"
      >
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 text-white p-4 sm:p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base sm:text-lg font-bold text-white">GNB AI Travel Concierge</h3>
                <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-[10px] font-bold uppercase tracking-wider border border-cyan-400/30">
                  Gemini Powered
                </span>
              </div>
              <p className="text-xs text-slate-400">Ask anything about routes, stops, schedules & amenities</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center space-x-2 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex-shrink-0 flex items-center space-x-1">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-600" />
            <span>Quick Ask:</span>
          </span>
          {PRESET_QUESTIONS.map((q, i) => (
            <button
              key={i}
              type="button"
              onClick={() => sendMessage(q)}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full bg-white border border-slate-200 hover:border-cyan-500 hover:bg-cyan-50 text-slate-700 hover:text-cyan-800 font-medium transition-all cursor-pointer shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg) => {
            const isAi = msg.role === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-7 h-7 rounded-xl bg-cyan-600 flex items-center justify-center text-white flex-shrink-0 shadow-xs mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[82%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm ${
                    isAi
                      ? 'bg-white text-slate-800 border border-slate-200'
                      : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-br-none'
                  }`}
                >
                  {/* Message Content formatted with bold and line breaks */}
                  <div className="space-y-1.5 whitespace-pre-wrap">
                    {msg.content.split('\n').map((line, index) => {
                      if (line.startsWith('• ') || line.startsWith('* ')) {
                        return (
                          <div key={index} className="flex items-start space-x-1.5 pl-1">
                            <span className="text-cyan-500 font-bold">•</span>
                            <span>
                              {line.substring(2).split('**').map((part, pIdx) =>
                                pIdx % 2 === 1 ? <strong key={pIdx} className="font-bold text-slate-900">{part}</strong> : part
                              )}
                            </span>
                          </div>
                        );
                      }
                      return (
                        <p key={index}>
                          {line.split('**').map((part, pIdx) =>
                            pIdx % 2 === 1 ? (
                              <strong key={pIdx} className={isAi ? 'font-bold text-slate-900' : 'font-bold text-white'}>
                                {part}
                              </strong>
                            ) : (
                              part
                            )
                          )}
                        </p>
                      );
                    })}
                  </div>

                  <span className={`block text-[10px] mt-2 ${isAi ? 'text-slate-400' : 'text-cyan-200 text-right'}`}>
                    {msg.timestamp}
                  </span>
                </div>

                {!isAi && (
                  <div className="w-7 h-7 rounded-xl bg-slate-800 flex items-center justify-center text-white flex-shrink-0 shadow-xs mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start space-x-2.5">
              <div className="w-7 h-7 rounded-xl bg-cyan-600 flex items-center justify-center text-white shadow-xs">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-3 text-xs text-slate-600 flex items-center space-x-2 shadow-xs">
                <Loader2 className="w-4 h-4 text-cyan-600 animate-spin" />
                <span>Thinking with Gemini...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              id="ai-chat-input"
              type="text"
              placeholder="Ask about boarding points, timing, or temple darshan..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="w-11 h-11 rounded-2xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white flex items-center justify-center shadow-md shadow-cyan-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>Official Helpline: +91 {TRAVEL_AGENCY_INFO.contactNumber}</span>
            <span>GNB AI Assistant • Powered by Gemini</span>
          </div>
        </div>

      </div>
    </div>
  );
};
