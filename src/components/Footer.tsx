import React from 'react';
import { Bus, Phone, Mail, MapPin, Clock, ShieldCheck, MessageCircle, HelpCircle } from 'lucide-react';
import { TRAVEL_AGENCY_INFO, FREQUENT_QUESTIONS } from '../data/travelData';

interface FooterProps {
  onOpenAiAssistant: () => void;
  onOpenManageBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAiAssistant, onOpenManageBooking }) => {
  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800">
      
      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest">HELP & ASSISTANCE</span>
          <h3 className="text-xl sm:text-2xl font-serif text-white uppercase mt-1">Frequently Asked Questions</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {FREQUENT_QUESTIONS.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <h4 className="text-xs sm:text-sm font-bold text-cyan-300 flex items-start space-x-2">
                <HelpCircle className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                <span>{item.q}</span>
              </h4>
              <p className="text-xs text-slate-400 pl-6 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-600 flex items-center justify-center text-white">
                <Bus className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-white">
                  GNB <span className="text-cyan-400 font-light">UNIQUE</span>
                </span>
                <span className="block text-xs text-slate-400">Raichur ⇄ Bangalore Luxury Sleeper</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Operating 2 daily high-end 2+1 AC sleeper buses between Raichur and Bangalore with confirmed berths at ₹1,200, prompt departures, and smooth highway connectivity.
            </p>

            <div className="flex items-center space-x-3">
              <a
                href={`https://wa.me/${TRAVEL_AGENCY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center space-x-1.5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>

              <a
                href={`tel:+91${TRAVEL_AGENCY_INFO.contactNumber}`}
                className="px-3.5 py-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 text-xs font-bold flex items-center space-x-1.5 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>+91 {TRAVEL_AGENCY_INFO.contactNumber}</span>
              </a>
            </div>
          </div>

          {/* Quick Routes */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold tracking-widest text-slate-300 uppercase">Daily Routes & Stops</h4>
            <ul className="text-xs text-slate-400 space-y-2">
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>Raichur Head Office (Ambedkar Circle)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>Mantralayam Circle (SRS Temple)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>Yemmiganur Bypass (Someshwara Circle)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>Adoni Junction (Post Office Jn)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                <span>Hebbal Esteem Mall • Majestic • Silk Board • Electronic City</span>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="md:col-span-5 space-y-3">
            <h4 className="text-xs font-bold tracking-widest text-slate-300 uppercase">GNB Head Office & Booking Desk</h4>
            
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Raichur Booking Office:</strong>
                  <p className="text-slate-400 text-[11px] mt-0.5">{TRAVEL_AGENCY_INFO.officeAddress}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Helpline / Reservations: <strong className="text-white">+91 {TRAVEL_AGENCY_INFO.contactNumber}</strong></span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Office Hours: <span className="text-slate-400">{TRAVEL_AGENCY_INFO.operatingHours}</span></span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} GNB Unique Travels (gnbbus.in). All rights reserved. Registered bus operator in Raichur, Karnataka.</p>
          <div className="flex items-center space-x-4">
            <a href="https://www.gnbbus.in" className="hover:text-cyan-400 font-mono text-slate-400">
              www.gnbbus.in
            </a>
            <span>•</span>
            <button onClick={onOpenAiAssistant} className="hover:text-cyan-400 cursor-pointer">
              Gemini AI Concierge
            </button>
            <span>•</span>
            <button onClick={onOpenManageBooking} className="hover:text-cyan-400 cursor-pointer">
              PNR Status
            </button>
            <span>•</span>
            <span>Razorpay Secured</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
