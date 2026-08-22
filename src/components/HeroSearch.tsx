import React from 'react';
import { ArrowRightLeft, Calendar, MapPin, Sparkles, Shield, Clock, Bus } from 'lucide-react';
import { CityId } from '../types';
import { CITY_OPTIONS } from '../data/travelData';

interface HeroSearchProps {
  fromCity: CityId;
  toCity: CityId;
  travelDate: string;
  onFromCityChange: (city: CityId) => void;
  onToCityChange: (city: CityId) => void;
  onDateChange: (date: string) => void;
  onSwapCities: () => void;
  onSearchSubmit: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  fromCity,
  toCity,
  travelDate,
  onFromCityChange,
  onToCityChange,
  onDateChange,
  onSwapCities,
  onSearchSubmit,
}) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-8 pb-16 lg:pb-24">
      {/* Background Graphic & Ambiance */}
      <div className="absolute inset-0 z-0 opacity-25 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-cyan-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Raazim-style Hero Curved Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 p-6 sm:p-10 lg:p-12 shadow-2xl text-center">
          
          {/* Subtle VIP badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PREMIUM LOGISTICS & PASSENGER TRANSPORT</span>
          </div>

          {/* Bold Display Title (Raazim look) */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight font-normal text-white uppercase max-w-4xl mx-auto leading-tight">
            EXPERIENCE VIP COMFORT
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto font-sans leading-relaxed">
            Daily Direct 2+1 Luxury AC Sleeper Express connecting <strong className="text-cyan-400">Raichur</strong> and <strong className="text-cyan-400">Bangalore</strong> with seamless stops at Mantralayam, Yemmiganur, & Adoni.
          </p>

          {/* Interactive Route Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-6">
            {CITY_OPTIONS.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  if (fromCity !== city.id) {
                    onToCityChange(city.id as CityId);
                  }
                }}
                className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border border-slate-700 bg-slate-800/80 text-slate-300 hover:bg-cyan-950 hover:border-cyan-500/50 hover:text-cyan-300 transition-all cursor-pointer"
              >
                {city.label}
              </button>
            ))}
          </div>

          {/* Floating Search & Booking Widget (Raazim rounded card) */}
          <div className="mt-10 max-w-5xl mx-auto bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 text-left">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              
              {/* FROM HUB */}
              <div className="md:col-span-3">
                <label className="block text-[11px] font-bold tracking-wider text-cyan-800 uppercase mb-1.5">
                  FROM HUB
                </label>
                <div className="relative">
                  <select
                    id="from-city-select"
                    value={fromCity}
                    onChange={(e) => onFromCityChange(e.target.value as CityId)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    {CITY_OPTIONS.map((city) => (
                      <option key={city.id} value={city.id} disabled={city.id === toCity}>
                        {city.label} ({city.state})
                      </option>
                    ))}
                  </select>
                  <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* SWAP BUTTON */}
              <div className="hidden md:flex md:col-span-1 justify-center items-center pb-2">
                <button
                  id="swap-cities-btn"
                  type="button"
                  onClick={onSwapCities}
                  className="w-10 h-10 rounded-full bg-slate-100 hover:bg-cyan-50 text-slate-600 hover:text-cyan-700 flex items-center justify-center transition-transform hover:rotate-180 duration-300 border border-slate-200 shadow-sm"
                  title="Swap Origin & Destination"
                >
                  <ArrowRightLeft className="w-4 h-4" />
                </button>
              </div>

              {/* TO DESTINATION */}
              <div className="md:col-span-3">
                <label className="block text-[11px] font-bold tracking-wider text-cyan-800 uppercase mb-1.5">
                  TO DESTINATION
                </label>
                <div className="relative">
                  <select
                    id="to-city-select"
                    value={toCity}
                    onChange={(e) => onToCityChange(e.target.value as CityId)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    {CITY_OPTIONS.map((city) => (
                      <option key={city.id} value={city.id} disabled={city.id === fromCity}>
                        {city.label} ({city.state})
                      </option>
                    ))}
                  </select>
                  <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* TRAVEL DATE */}
              <div className="md:col-span-3">
                <label className="block text-[11px] font-bold tracking-wider text-cyan-800 uppercase mb-1.5">
                  TRAVEL DATE
                </label>
                <div className="relative">
                  <input
                    id="travel-date-input"
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => onDateChange(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-900 font-semibold text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 focus:outline-none transition-all cursor-pointer"
                  />
                  <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* CHECK SEATS BUTTON */}
              <div className="md:col-span-2">
                <button
                  id="check-seats-cta-btn"
                  type="button"
                  onClick={onSearchSubmit}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm tracking-wide uppercase py-3.5 px-4 rounded-2xl shadow-lg shadow-cyan-600/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Check Seats</span>
                </button>
              </div>

            </div>

            {/* Quick Fare & Class level tag */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-slate-700">Class Level:</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  2+1 AC Sleeper (36 Berths)
                </span>
              </div>
              <div className="flex items-center space-x-1 text-slate-700 font-semibold">
                <span>Standard Berth Fare:</span>
                <span className="text-cyan-700 font-bold text-sm">₹1,200</span>
                <span className="text-slate-400 font-normal text-[11px]">(All taxes & linen included)</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
