import React, { useState, useMemo } from 'react';
import { RouteStop } from '../types';
import { 
  MapPin, 
  Clock, 
  Navigation, 
  CheckCircle2, 
  Search, 
  PhoneCall, 
  ArrowRight, 
  ShieldAlert, 
  Compass,
  Calendar,
  Layers,
  Map
} from 'lucide-react';

interface BoardingDropSelectorProps {
  pickups: RouteStop[];
  drops: RouteStop[];
  selectedPickup: RouteStop | null;
  selectedDrop: RouteStop | null;
  onSelectPickup: (stop: RouteStop) => void;
  onSelectDrop: (stop: RouteStop) => void;
  travelDate?: string;
}

export const BoardingDropSelector: React.FC<BoardingDropSelectorProps> = ({
  pickups,
  drops,
  selectedPickup,
  selectedDrop,
  onSelectPickup,
  onSelectDrop,
  travelDate,
}) => {
  const [activeTab, setActiveTab] = useState<'both' | 'boarding' | 'dropping'>('both');
  const [pickupSearch, setPickupSearch] = useState('');
  const [dropSearch, setDropSearch] = useState('');

  // Format date for the badges like "23 Aug" in the screenshot
  const formattedDate = useMemo(() => {
    if (!travelDate) return '23 Aug';
    try {
      const d = new Date(travelDate);
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    } catch {
      return '23 Aug';
    }
  }, [travelDate]);

  // Filtered lists based on search
  const filteredPickups = useMemo(() => {
    if (!pickupSearch.trim()) return pickups;
    const query = pickupSearch.toLowerCase();
    return pickups.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.landmark.toLowerCase().includes(query) ||
        p.city.toLowerCase().includes(query) ||
        p.time.toLowerCase().includes(query)
    );
  }, [pickups, pickupSearch]);

  const filteredDrops = useMemo(() => {
    if (!dropSearch.trim()) return drops;
    const query = dropSearch.toLowerCase();
    return drops.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.landmark.toLowerCase().includes(query) ||
        d.city.toLowerCase().includes(query) ||
        d.time.toLowerCase().includes(query)
    );
  }, [drops, dropSearch]);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-7 border border-slate-200 shadow-xl text-slate-800">
      
      {/* Header with Step Indicator */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-600 text-xs font-bold uppercase tracking-wider border border-red-200">
              Step 2 of 3
            </span>
            <span className="text-xs text-slate-500 font-medium">Exact Timings & Verified Bus Stops</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 font-display tracking-tight">
            Select Boarding & Dropping Points
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Choose your convenient pickup location in Raichur/Route and destination drop stop in Bangalore.
          </p>
        </div>

        {/* View Toggle Tabs for Mobile */}
        <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('both')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'both'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Side by Side
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('boarding')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'boarding'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Boarding ({pickups.length})</span>
            {selectedPickup && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dropping')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeTab === 'dropping'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Dropping ({drops.length})</span>
            {selectedDrop && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
          </button>
        </div>
      </div>

      {/* Selected Summary Banner */}
      <div className="my-5 bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          {/* Pickup Selected Info */}
          <div className="flex items-start space-x-3 pb-3 md:pb-0">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              selectedPickup ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-slate-100 text-slate-400'
            }`}>
              <Navigation className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Selected Boarding Point</span>
              {selectedPickup ? (
                <div>
                  <div className="flex items-center gap-2 flex-wrap mt-0.5">
                    <p className="text-sm font-bold text-slate-900">{selectedPickup.name}</p>
                    <span className="text-xs font-bold px-2 py-0.5 bg-red-600 text-white rounded-md">
                      {selectedPickup.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{selectedPickup.landmark}</p>
                </div>
              ) : (
                <p className="text-xs font-semibold text-red-600 mt-1">Please select your boarding stop from the list below</p>
              )}
            </div>
          </div>

          {/* Drop Selected Info */}
          <div className="flex items-start space-x-3 pt-3 md:pt-0 md:pl-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              selectedDrop ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-slate-100 text-slate-400'
            }`}>
              <MapPin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Selected Dropping Point</span>
              {selectedDrop ? (
                <div>
                  <div className="flex items-center gap-2 flex-wrap mt-0.5">
                    <p className="text-sm font-bold text-slate-900">{selectedDrop.name}</p>
                    <span className="text-xs font-bold px-2 py-0.5 bg-slate-900 text-white rounded-md">
                      {selectedDrop.time}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{selectedDrop.landmark}</p>
                </div>
              ) : (
                <p className="text-xs font-semibold text-red-600 mt-1">Please select your dropping stop from the list below</p>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Main Redbus-Style Cards Grid */}
      <div className={`grid gap-6 ${activeTab === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        
        {/* BOARDING POINTS COLUMN (Screenshot Reference Left Column) */}
        {(activeTab === 'both' || activeTab === 'boarding') && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            
            {/* Column Header Card */}
            <div className="p-4 sm:p-5 bg-white border-b border-slate-200">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Boarding points
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Select Boarding Point ({pickups.length} points available)</p>

              {/* Quick Search */}
              <div className="relative mt-3">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pickupSearch}
                  onChange={(e) => setPickupSearch(e.target.value)}
                  placeholder="Search boarding point or landmark..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                />
                {pickupSearch && (
                  <button
                    type="button"
                    onClick={() => setPickupSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Stops List */}
            <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto custom-scrollbar">
              {filteredPickups.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  No boarding points match "{pickupSearch}".
                </div>
              ) : (
                filteredPickups.map((stop) => {
                  const isSelected = selectedPickup?.id === stop.id;
                  return (
                    <div
                      key={stop.id}
                      id={`pickup-stop-${stop.id}`}
                      onClick={() => onSelectPickup(stop)}
                      className={`p-4 transition-colors cursor-pointer select-none flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-red-50/70 border-l-4 border-l-red-600'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Left: Time & Date Badge (matching screenshot) */}
                      <div className="w-16 shrink-0">
                        <span className="text-sm font-bold text-slate-900 block font-mono">
                          {stop.time}
                        </span>
                        <span className="text-[11px] font-semibold text-rose-500 block">
                          {formattedDate}
                        </span>
                      </div>

                      {/* Middle: Stop Name & Landmark */}
                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className={`text-sm font-bold leading-snug ${isSelected ? 'text-red-700' : 'text-slate-900'}`}>
                          {stop.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed break-words">
                          {stop.landmark}
                        </p>
                        {stop.phone && (
                          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-red-600 font-medium">
                            <PhoneCall className="w-3 h-3" />
                            <span>Helpline: +91 {stop.phone}</span>
                          </div>
                        )}
                      </div>

                      {/* Right: Circular Radio button (matching screenshot) */}
                      <div className="shrink-0 pt-0.5">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            isSelected
                              ? 'border-red-600 bg-red-600'
                              : 'border-slate-400 bg-white hover:border-slate-600'
                          }`}
                        >
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* DROPPING POINTS COLUMN (Screenshot Reference Right Column) */}
        {(activeTab === 'both' || activeTab === 'dropping') && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
            
            {/* Column Header Card */}
            <div className="p-4 sm:p-5 bg-white border-b border-slate-200">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Dropping points
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Select Dropping Point ({drops.length} points available)</p>

              {/* Quick Search */}
              <div className="relative mt-3">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={dropSearch}
                  onChange={(e) => setDropSearch(e.target.value)}
                  placeholder="Search dropping point or landmark..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                />
                {dropSearch && (
                  <button
                    type="button"
                    onClick={() => setDropSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Stops List */}
            <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto custom-scrollbar">
              {filteredDrops.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-400">
                  No dropping points match "{dropSearch}".
                </div>
              ) : (
                filteredDrops.map((stop) => {
                  const isSelected = selectedDrop?.id === stop.id;
                  return (
                    <div
                      key={stop.id}
                      id={`drop-stop-${stop.id}`}
                      onClick={() => onSelectDrop(stop)}
                      className={`p-4 transition-colors cursor-pointer select-none flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-red-50/70 border-l-4 border-l-red-600'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      {/* Left: Time & Date Badge (matching screenshot) */}
                      <div className="w-16 shrink-0">
                        <span className="text-sm font-bold text-slate-900 block font-mono">
                          {stop.time}
                        </span>
                        <span className="text-[11px] font-semibold text-rose-500 block">
                          {formattedDate}
                        </span>
                      </div>

                      {/* Middle: Stop Name & Landmark */}
                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className={`text-sm font-bold leading-snug ${isSelected ? 'text-red-700' : 'text-slate-900'}`}>
                          {stop.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed break-words">
                          {stop.landmark}
                        </p>
                      </div>

                      {/* Right: Circular Radio button (matching screenshot) */}
                      <div className="shrink-0 pt-0.5">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            isSelected
                              ? 'border-red-600 bg-red-600'
                              : 'border-slate-400 bg-white hover:border-slate-600'
                          }`}
                        >
                          {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

      </div>

      {/* Helpful Guidelines Footer */}
      <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Please report at the boarding point at least <strong>15 minutes</strong> prior to departure time.</span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center gap-2">
          <span>Live GPS driver tracking link sent via WhatsApp & SMS.</span>
        </div>
      </div>

    </div>
  );
};
