import React, { useState } from 'react';
import { Seat, BusTrip } from '../types';
import { User, Check, Layers, Sparkles, AlertCircle, Info } from 'lucide-react';

interface SeatLayoutProps {
  trip: BusTrip;
  seats: Seat[];
  selectedSeatIds: string[];
  onSeatToggle: (seat: Seat) => void;
  maxSeats?: number;
}

export const SeatLayout: React.FC<SeatLayoutProps> = ({
  trip,
  seats,
  selectedSeatIds,
  onSeatToggle,
  maxSeats = 6,
}) => {
  const [activeDeckTab, setActiveDeckTab] = useState<'all' | 'lower' | 'upper'>('all');

  const lowerSeats = seats.filter((s) => s.deck === 'lower');
  const upperSeats = seats.filter((s) => s.deck === 'upper');

  // Group seats by row (1 to 6)
  const groupSeatsByRow = (deckSeats: Seat[]) => {
    const rows: { rowNum: number; single: Seat | null; aisle: Seat | null; window: Seat | null }[] = [];
    for (let r = 1; r <= 6; r++) {
      const single = deckSeats.find((s) => s.row === r && s.col === 1) || null;
      const aisle = deckSeats.find((s) => s.row === r && s.col === 2) || null;
      const window = deckSeats.find((s) => s.row === r && s.col === 3) || null;
      rows.push({ rowNum: r, single, aisle, window });
    }
    return rows;
  };

  const lowerRows = groupSeatsByRow(lowerSeats);
  const upperRows = groupSeatsByRow(upperSeats);

  // Render an individual sleeper berth in exact RedBus style
  const renderBerth = (seat: Seat | null) => {
    if (!seat) return <div className="w-12 h-24 invisible" />;

    const isSelected = selectedSeatIds.includes(seat.id);
    const isBookedMale = seat.status === 'booked_male';
    const isBookedFemale = seat.status === 'booked_female';
    const isBooked = isBookedMale || isBookedFemale;

    let containerStyle = '';
    let pillowStyle = '';

    if (isSelected) {
      containerStyle = 'border-2 border-emerald-600 bg-emerald-600 text-white shadow-md scale-[1.03]';
      pillowStyle = 'bg-emerald-400/50';
    } else if (isBookedFemale) {
      containerStyle = 'border border-pink-200 bg-pink-50/90 text-pink-500 cursor-not-allowed';
      pillowStyle = 'bg-pink-200';
    } else if (isBookedMale) {
      containerStyle = 'border border-slate-200 bg-slate-100/90 text-slate-400 cursor-not-allowed';
      pillowStyle = 'bg-slate-300';
    } else {
      // Available (RedBus green outline)
      containerStyle = 'border-2 border-emerald-600 bg-white hover:bg-emerald-50 text-slate-800 cursor-pointer hover:shadow-md';
      pillowStyle = 'bg-emerald-100 border border-emerald-300';
    }

    return (
      <div className="flex flex-col items-center">
        <button
          type="button"
          id={`seat-berth-${seat.id}`}
          onClick={() => !isBooked && onSeatToggle(seat)}
          disabled={isBooked}
          className={`relative w-12 sm:w-14 h-24 sm:h-28 rounded-xl transition-all duration-150 flex flex-col justify-between p-1.5 select-none ${containerStyle}`}
          title={
            isBooked
              ? `Seat ${seat.number} (${isBookedFemale ? 'Female' : 'Booked'})`
              : `Seat ${seat.number} - ₹${seat.price} (${seat.deck === 'lower' ? 'Lower' : 'Upper'} Sleeper)`
          }
        >
          {/* Top/Head pillow area */}
          <div className="w-full flex justify-between items-start">
            <span className={`text-[10px] font-bold ${isSelected ? 'text-white' : 'text-slate-500'}`}>
              {seat.number}
            </span>
            {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
            {isBookedFemale && <span className="text-[10px] font-bold text-pink-400">♀</span>}
          </div>

          {/* Center Graphic */}
          <div className="flex-1 flex items-center justify-center">
            {isBookedFemale && <User className="w-5 h-5 text-pink-400 opacity-60" />}
            {isBookedMale && <User className="w-5 h-5 text-slate-400 opacity-60" />}
            {!isBooked && !isSelected && (
              <span className="text-[9px] font-semibold text-emerald-800">Sleeper</span>
            )}
            {isSelected && (
              <span className="text-[10px] font-bold text-emerald-100 tracking-wider uppercase">Selected</span>
            )}
          </div>

          {/* Bottom Pillow / Footrest Bar (RedBus iconic indicator) */}
          <div className={`w-8 h-1.5 mx-auto rounded-full ${pillowStyle}`} />
        </button>

        {/* Price tag below berth */}
        <span className={`text-[11px] mt-1 font-semibold ${isSelected ? 'text-emerald-700' : isBooked ? 'text-slate-400' : 'text-slate-700'}`}>
          {isBooked ? 'Sold' : `₹${seat.price}`}
        </span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-xl">
      {/* Header & Status Legend */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Select Your Sleeper Berths</h2>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-100 text-cyan-800">
              36 Total Berths (2+1)
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Spacious luxury sleeper berths with individual charging points, fleece blankets, and reading lamps.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center space-x-1.5">
            <div className="w-4 h-6 rounded border-2 border-emerald-600 bg-white" />
            <span className="text-slate-600 font-medium">Available (₹1,200)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-4 h-6 rounded bg-emerald-600 text-white flex items-center justify-center text-[9px] font-bold">✓</div>
            <span className="text-slate-900 font-bold">Selected</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-4 h-6 rounded bg-slate-200 border border-slate-300" />
            <span className="text-slate-500">Sold (Male)</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className="w-4 h-6 rounded bg-pink-100 border border-pink-300 text-pink-500 text-[9px] flex items-center justify-center font-bold">♀</div>
            <span className="text-pink-600">Reserved (Female)</span>
          </div>
        </div>
      </div>

      {/* Deck Selector Tabs (for mobile/tablet convenience) */}
      <div className="flex sm:hidden justify-center my-4">
        <div className="inline-flex p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveDeckTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeDeckTab === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            All Decks
          </button>
          <button
            type="button"
            onClick={() => setActiveDeckTab('lower')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeDeckTab === 'lower' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            Lower Deck
          </button>
          <button
            type="button"
            onClick={() => setActiveDeckTab('upper')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeDeckTab === 'upper' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
            }`}
          >
            Upper Deck
          </button>
        </div>
      </div>

      {/* Bus Decks Grid (Side-by-Side Lower & Upper deck like RedBus) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
        
        {/* LOWER DECK */}
        {(activeDeckTab === 'all' || activeDeckTab === 'lower') && (
          <div className="bg-slate-50/80 rounded-3xl p-5 sm:p-6 border border-slate-200 relative">
            
            {/* Deck Header with Steering Wheel Icon on Driver Front */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Lower deck</h3>
                <span className="text-xs text-slate-500">18 Berths (L1 to L18)</span>
              </div>
              
              {/* RedBus Driver Steering Wheel Icon */}
              <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Driver</span>
                <div className="w-8 h-8 rounded-full border-2 border-slate-400 flex items-center justify-center text-slate-500 font-black">
                  <svg className="w-5 h-5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="2" />
                    <line x1="12" y1="2" x2="12" y2="10" />
                    <line x1="12" y1="14" x2="12" y2="22" />
                    <line x1="2" y1="12" x2="10" y2="12" />
                    <line x1="14" y1="12" x2="22" y2="12" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Sleeper Layout Rows */}
            <div className="space-y-4">
              {lowerRows.map((row) => (
                <div key={`lower-row-${row.rowNum}`} className="flex items-center justify-between gap-2 sm:gap-4">
                  {/* Left Single Sleeper Berth */}
                  <div>
                    {renderBerth(row.single)}
                  </div>

                  {/* Gangway / Walking Aisle */}
                  <div className="flex-1 flex items-center justify-center text-[10px] text-slate-300 font-mono tracking-widest uppercase">
                    • AISLE •
                  </div>

                  {/* Right Double Sleeper Berths (Aisle + Window) */}
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    {renderBerth(row.aisle)}
                    {renderBerth(row.window)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
              <span>← Entry Door</span>
              <span>Back of Bus →</span>
            </div>
          </div>
        )}

        {/* UPPER DECK */}
        {(activeDeckTab === 'all' || activeDeckTab === 'upper') && (
          <div className="bg-slate-50/80 rounded-3xl p-5 sm:p-6 border border-slate-200 relative">
            
            {/* Deck Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Upper deck</h3>
                <span className="text-xs text-slate-500">18 Berths (U1 to U18)</span>
              </div>
              <div className="px-3 py-1.5 rounded-2xl bg-white border border-slate-200 text-xs font-semibold text-cyan-800 shadow-sm flex items-center space-x-1">
                <Layers className="w-3.5 h-3.5 text-cyan-600" />
                <span>Panoramic Window View</span>
              </div>
            </div>

            {/* Sleeper Layout Rows */}
            <div className="space-y-4">
              {upperRows.map((row) => (
                <div key={`upper-row-${row.rowNum}`} className="flex items-center justify-between gap-2 sm:gap-4">
                  {/* Left Single Sleeper Berth */}
                  <div>
                    {renderBerth(row.single)}
                  </div>

                  {/* Gangway / Walking Aisle */}
                  <div className="flex-1 flex items-center justify-center text-[10px] text-slate-300 font-mono tracking-widest uppercase">
                    • AISLE •
                  </div>

                  {/* Right Double Sleeper Berths (Aisle + Window) */}
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    {renderBerth(row.aisle)}
                    {renderBerth(row.window)}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
              <span>Upper Front</span>
              <span>Back of Bus →</span>
            </div>
          </div>
        )}

      </div>

      {/* Selected Seats Live Summary Strip */}
      {selectedSeatIds.length > 0 && (
        <div className="mt-8 p-4 sm:p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-cyan-950 text-white rounded-3xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-cyan-300 font-bold uppercase tracking-wider">
                Selected Berths ({selectedSeatIds.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedSeatIds.map((id) => (
                <span
                  key={id}
                  className="px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 rounded-xl text-xs font-bold"
                >
                  Berth {id} (₹1,200)
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-xs text-slate-400">Total Seat Fare</p>
              <p className="text-2xl font-black text-white">
                ₹{(selectedSeatIds.length * 1200).toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
