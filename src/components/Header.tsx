import React from 'react';
import { Bus, Phone, MessageSquare, Ticket, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { TRAVEL_AGENCY_INFO } from '../data/travelData';

interface HeaderProps {
  onOpenManageBooking: () => void;
  onOpenAiAssistant: () => void;
  onOpenOperatorPortal: () => void;
  onBookSeatClick: () => void;
  activeBookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenManageBooking,
  onOpenAiAssistant,
  onOpenOperatorPortal,
  onBookSeatClick,
  activeBookingsCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <div 
            id="brand-logo-container"
            onClick={onBookSeatClick}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
              <Bus className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                  GNB <span className="text-cyan-400 font-light">UNIQUE</span>
                </span>
                <span className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-cyan-950 text-cyan-400 border border-cyan-800/60 rounded">
                  Travels
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Raichur ⇄ Bangalore Daily 2+1 AC Sleeper
              </p>
            </div>
          </div>

          {/* Navigation Links & Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            
            {/* Direct Phone / WhatsApp Button */}
            <a
              id="header-phone-contact-btn"
              href={`tel:+91${TRAVEL_AGENCY_INFO.contactNumber}`}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-cyan-600/30 transition-all active:scale-95"
              title="Call Raichur Head Office"
            >
              <Phone className="w-4 h-4 animate-pulse text-cyan-100" />
              <span className="hidden md:inline">+91 {TRAVEL_AGENCY_INFO.contactNumber}</span>
              <span className="md:hidden">Call Desk</span>
            </a>

            {/* AI Assistant Quick Pill */}
            <button
              id="header-ai-assistant-btn"
              onClick={onOpenAiAssistant}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs sm:text-sm font-medium transition-all"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Ask Gemini AI</span>
              <span className="sm:hidden">AI</span>
            </button>

            {/* Manage / PNR Booking Button */}
            <button
              id="header-pnr-lookup-btn"
              onClick={onOpenManageBooking}
              className="relative flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium transition-all"
            >
              <Ticket className="w-4 h-4 text-slate-300" />
              <span className="hidden sm:inline">My Ticket / PNR</span>
              <span className="sm:hidden">PNR</span>
              {activeBookingsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-500 text-white rounded-full text-[11px] font-bold flex items-center justify-center">
                  {activeBookingsCount}
                </span>
              )}
            </button>

            {/* Operator Manifest Toggle */}
            <button
              id="header-operator-portal-btn"
              onClick={onOpenOperatorPortal}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800/60 hover:bg-slate-700 border border-slate-700/80 text-slate-400 hover:text-slate-200 text-xs sm:text-sm font-medium transition-all"
              title="GNB Office Manifest & Driver Chart"
            >
              <UserCheck className="w-4 h-4" />
              <span className="hidden lg:inline">Operator Desk</span>
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
