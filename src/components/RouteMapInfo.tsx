import React from 'react';
import { 
  MapPin, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Wifi, 
  BatteryCharging, 
  Wind, 
  Compass, 
  Coffee, 
  Lightbulb, 
  HeartHandshake,
  CheckCircle2,
  Navigation
} from 'lucide-react';
import { TRAVEL_AGENCY_INFO } from '../data/travelData';

export const RouteMapInfo: React.FC = () => {
  const stops = [
    { name: 'Raichur Private Bus Stand Hub', time: '22:00 (Dep)', landmark: 'Walcut Ground Behind Reliance Smart', type: 'origin' },
    { name: 'Navodaya Medical College Raichur', time: '22:15', landmark: 'Mantralaya Road Point', type: 'stop' },
    { name: 'Mantralayam Circle', time: '23:00', landmark: 'SRS Mutt Temple Highway Junction', type: 'stop' },
    { name: 'Yemmiganur Bypass', time: '23:45', landmark: 'Someshwara Circle Highway Point', type: 'stop' },
    { name: 'Adoni Junction', time: '00:30', landmark: 'Head Post Office & Railway Station Road', type: 'stop' },
    { name: 'BIAL Airport Toll', time: '04:45', landmark: 'Chikkajala / Airport Toll Gate', type: 'drop' },
    { name: 'Hebbal Esteem Mall', time: '05:15', landmark: 'Near Esteem Mall Service Road', type: 'drop' },
    { name: 'Majestic Anand Rao Circle', time: '05:45', landmark: 'Next to Rajmahal Hotel Anandrao Circle', type: 'drop' },
    { name: 'Silk Board / Electronic City', time: '06:25 - 06:40', landmark: 'Silk Board Metro & E-City BMTC Stop', type: 'drop' },
    { name: 'Chandapura', time: '06:55 (Arr)', landmark: 'A to B Hotel Chandapura', type: 'destination' },
  ];

  const amenities = [
    {
      icon: <Wind className="w-6 h-6 text-cyan-500" />,
      title: 'Climate Controlled AC',
      desc: 'Powerful individual AC vents with optimized temperature control.',
    },
    {
      icon: <BatteryCharging className="w-6 h-6 text-cyan-500" />,
      title: 'Type-C & USB Fast Charging',
      desc: 'Dedicated high-speed charging port at every single & double berth.',
    },
    {
      icon: <Coffee className="w-6 h-6 text-cyan-500" />,
      title: 'Fresh Fleece Linen & Water',
      desc: 'Sanitized soft blanket, clean pillow, and complimentary mineral water bottle.',
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-cyan-500" />,
      title: 'Personal LED Reading Light',
      desc: 'Focus LED night lamps for undisturbed bedtime reading and working.',
    },
    {
      icon: <Compass className="w-6 h-6 text-cyan-500" />,
      title: 'Live GPS Bus Tracking',
      desc: 'Real-time live location updates sent to your phone via SMS/WhatsApp.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-cyan-500" />,
      title: 'Emergency SOS & Air Suspension',
      desc: 'Ultra-smooth BharatBenz air-suspension chassis for peaceful sleep.',
    },
  ];

  return (
    <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>DAILY UP & DOWN EXPRESS HIGHWAY ROUTE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white uppercase tracking-tight">
            Raichur ⇄ Bangalore Route & Stops
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Comfortable overnight journey connecting Raichur, Mantralayam, Yemmiganur, Adoni, and major Bangalore IT hubs.
          </p>
        </div>

        {/* Visual Roadmap Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
            {stops.slice(0, 4).map((stop, idx) => (
              <div
                key={stop.name}
                className="p-5 rounded-3xl bg-slate-800/90 border border-slate-700 hover:border-cyan-500/50 transition-all shadow-xl space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-xl bg-cyan-600 text-white font-black text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800/60">
                    {stop.time}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{stop.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{stop.landmark}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10 mt-4 sm:mt-6">
            {stops.slice(4).map((stop, idx) => (
              <div
                key={stop.name}
                className="p-5 rounded-3xl bg-slate-800/90 border border-slate-700 hover:border-indigo-500/50 transition-all shadow-xl space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white font-black text-xs flex items-center justify-center">
                    {idx + 5}
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-950/80 px-2.5 py-1 rounded-lg border border-indigo-800/60">
                    {stop.time}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{stop.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{stop.landmark}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mantralayam Raghavendra Swamy Temple Special Banner */}
        <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/80 border border-amber-500/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 flex-shrink-0">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-wider uppercase text-amber-400 bg-amber-950 px-2.5 py-0.5 rounded border border-amber-800">
                Mantralayam Devotee Special
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-bold text-white mt-1">
                Direct Drop at Mantralayam Circle (Raghavendra Swamy Mutt)
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl">
                Arrive refreshed at 5:30 AM directly at Mantralayam Circle for morning Nirmalya Darshanam and Seva. Daily returns back to Bangalore & Raichur every night.
              </p>
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <a
              href={`tel:+91${TRAVEL_AGENCY_INFO.contactNumber}`}
              className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/20 transition-all inline-flex items-center space-x-1.5 cursor-pointer"
            >
              <span>Book Mantralayam Seat</span>
            </a>
          </div>
        </div>

        {/* Amenities Grid */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-serif uppercase tracking-tight text-white">
              VIP Sleeper Cabin Amenities
            </h3>
            <p className="text-xs text-slate-400 mt-1">Designed for quiet, luxurious, and uninterrupted overnight sleep</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {amenities.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-800/60 border border-slate-700/70 hover:border-cyan-500/40 transition-all space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center">
                  {item.icon}
                </div>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
