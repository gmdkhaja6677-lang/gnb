import React, { useState } from 'react';
import { BusTrip, Booking } from '../types';
import { Bus, UserCheck, Printer, Users, CheckCircle2, Phone, MapPin, X } from 'lucide-react';
import { TRAVEL_AGENCY_INFO, BUS_TRIPS } from '../data/travelData';

interface OperatorManifestModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
}

export const OperatorManifestModal: React.FC<OperatorManifestModalProps> = ({
  isOpen,
  onClose,
  bookings,
}) => {
  const [selectedBusId, setSelectedBusId] = useState<string>('GNB-01-RC-BLR');

  if (!isOpen) return null;

  const currentBus = BUS_TRIPS.find((b) => b.id === selectedBusId) || BUS_TRIPS[0];
  const busBookings = bookings.filter((b) => b.tripId === selectedBusId && b.status === 'CONFIRMED');

  const totalPassengersBooked = busBookings.reduce((sum, b) => sum + b.passengers.length, 0);
  const occupancyPercentage = Math.round(((14 + totalPassengersBooked) / 36) * 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        id="operator-manifest-dialog"
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-600 flex items-center justify-center text-white">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-bold text-white">GNB Operator Desk & Driver Manifest</h3>
                <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 text-[10px] font-bold uppercase border border-cyan-800">
                  Head Office Raichur
                </span>
              </div>
              <p className="text-xs text-slate-400">Daily Bus Trip Passenger Manifest & Boarding Point Count</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Chart</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bus Selector Tabs */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            {BUS_TRIPS.map((bus) => (
              <button
                key={bus.id}
                type="button"
                onClick={() => setSelectedBusId(bus.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedBusId === bus.id
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {bus.busName} ({bus.fromCityName} ➔ {bus.toCityName})
              </button>
            ))}
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center space-x-4 text-xs font-semibold">
            <div className="text-slate-600">
              Departure: <strong className="text-slate-900">{currentBus.departureTime}</strong>
            </div>
            <div className="text-cyan-800 bg-cyan-50 px-3 py-1 rounded-lg border border-cyan-200">
              Estimated Occupancy: <strong>{occupancyPercentage}%</strong> (36 Berths)
            </div>
          </div>
        </div>

        {/* Manifest Table */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6">
          
          {/* Pickup Point Summary Cards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              BOARDING POINT COUNTS (TODAY'S 9:00 PM TRIP)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentBus.pickupStops.map((stop, i) => (
                <div key={stop.id} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="text-[11px] font-bold text-slate-500">{stop.time}</p>
                  <p className="text-xs font-bold text-slate-900 truncate mt-0.5">{stop.name}</p>
                  <p className="text-[11px] text-cyan-700 font-semibold mt-1">
                    {i === 0 ? '8 Passengers' : i === 1 ? '5 Passengers' : i === 2 ? '4 Passengers' : '3 Passengers'}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Passenger Chart List */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              PASSENGER BERTH ALLOCATION LIST
            </h4>

            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4">Berth</th>
                    <th className="py-2.5 px-4">Passenger Name</th>
                    <th className="py-2.5 px-4">Gender/Age</th>
                    <th className="py-2.5 px-4">Pickup Point</th>
                    <th className="py-2.5 px-4">Dropping Point</th>
                    <th className="py-2.5 px-4">Contact Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {/* Dynamic booked passengers from state */}
                  {busBookings.flatMap((b) =>
                    b.passengers.map((p) => (
                      <tr key={`${b.pnr}-${p.seatId}`} className="bg-cyan-50/50 font-medium">
                        <td className="py-2.5 px-4 font-mono font-bold text-cyan-800">{p.seatNumber}</td>
                        <td className="py-2.5 px-4 font-bold text-slate-900">{p.fullName}</td>
                        <td className="py-2.5 px-4 text-slate-600">{p.gender} / {p.age}</td>
                        <td className="py-2.5 px-4 text-slate-700">{b.selectedPickup.name}</td>
                        <td className="py-2.5 px-4 text-slate-700">{b.selectedDrop.name}</td>
                        <td className="py-2.5 px-4 font-mono text-slate-800">{b.primaryContact.phone}</td>
                      </tr>
                    ))
                  )}

                  {/* Seeded confirmed passengers for full realistic manifest */}
                  {[
                    { berth: 'L1', name: 'Ramesh Patil', ga: 'Male / 42', pick: 'Raichur Head Office', drop: 'Tin Factory', ph: '9845112340' },
                    { berth: 'L2', name: 'Sunitha Rao', ga: 'Female / 36', pick: 'Mantralayam Circle', drop: 'Marathahalli', ph: '9448123981' },
                    { berth: 'L3', name: 'Nagaraj G', ga: 'Male / 29', pick: 'Yemmiganur Bypass', drop: 'Electronic City', ph: '9740112948' },
                    { berth: 'L8', name: 'Lakshmi Devi', ga: 'Female / 52', pick: 'Adoni Junction', drop: 'Esteem Mall Hebbal', ph: '9441226951' },
                    { berth: 'U2', name: 'Venkatesh K', ga: 'Male / 31', pick: 'Raichur Head Office', drop: 'Marathahalli', ph: '9148293812' },
                    { berth: 'U3', name: 'Deepak Sharma', ga: 'Male / 28', pick: 'Mantralayam Circle', drop: 'Tin Factory', ph: '9880123765' },
                  ].map((row) => (
                    <tr key={row.berth} className="hover:bg-slate-50 font-medium">
                      <td className="py-2.5 px-4 font-mono font-bold text-slate-800">{row.berth}</td>
                      <td className="py-2.5 px-4 font-bold text-slate-900">{row.name}</td>
                      <td className="py-2.5 px-4 text-slate-600">{row.ga}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.pick}</td>
                      <td className="py-2.5 px-4 text-slate-700">{row.drop}</td>
                      <td className="py-2.5 px-4 font-mono text-slate-600">{row.ph}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500">
          <span>GNB Unique Travels Raichur Control Office</span>
          <span>Helpline & Driver Dispatch: <strong>+91 {TRAVEL_AGENCY_INFO.contactNumber}</strong></span>
        </div>
      </div>
    </div>
  );
};
