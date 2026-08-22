import React from 'react';
import { Booking } from '../types';
import { 
  Bus, 
  MapPin, 
  Clock, 
  Calendar, 
  Phone, 
  CheckCircle2, 
  Printer, 
  Share2, 
  QrCode, 
  ShieldCheck, 
  ArrowLeft,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { TRAVEL_AGENCY_INFO } from '../data/travelData';

interface TicketPassProps {
  booking: Booking;
  onBookAnother: () => void;
  onCancelBooking?: (pnr: string) => void;
}

export const TicketPass: React.FC<TicketPassProps> = ({
  booking,
  onBookAnother,
  onCancelBooking,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const message = `*GNB UNIQUE TRAVELS - E-TICKET CONFIRMATION*\nPNR: ${booking.pnr}\nRoute: ${booking.fromCity} ➔ ${booking.toCity}\nDate: ${booking.travelDate}\nBoarding: ${booking.selectedPickup.name} at ${booking.selectedPickup.time}\nDrop: ${booking.selectedDrop.name}\nBerths: ${booking.passengers.map((p) => p.seatNumber).join(', ')}\nHelpline: +91 9441226951`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Confirmation Success Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 print:hidden">
        <div className="flex items-center space-x-4 text-center sm:text-left">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-950/40 text-emerald-100 text-xs font-bold uppercase tracking-wider">
              Booking Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">Ticket Confirmed!</h1>
            <p className="text-xs sm:text-sm text-emerald-100 mt-0.5">
              Confirmation SMS & E-Ticket sent to <strong className="text-white">{booking.primaryContact.phone}</strong>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:bg-slate-100 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-slate-700" />
            <span>Print / Save PDF</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="px-4 py-2.5 rounded-xl bg-emerald-900/60 hover:bg-emerald-950 text-white font-bold text-xs sm:text-sm border border-emerald-400/30 transition-all flex items-center space-x-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-emerald-300" />
            <span>Share Ticket</span>
          </button>
        </div>
      </div>

      {/* Main Boarding Pass Physical Ticket Style Card */}
      <div 
        id="printable-ticket-card"
        className="bg-white rounded-3xl border-2 border-slate-300 shadow-2xl overflow-hidden print:border-none print:shadow-none"
      >
        
        {/* Ticket Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-600 flex items-center justify-center text-white font-black shadow-lg">
              <Bus className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">GNB UNIQUE TRAVELS</h2>
                <span className="px-2 py-0.5 rounded bg-cyan-900 text-cyan-300 text-[10px] font-bold uppercase">Official E-Ticket</span>
              </div>
              <p className="text-xs text-slate-400">Raichur ⇄ Bangalore 2+1 AC Luxury Sleeper Express</p>
            </div>
          </div>

          {/* PNR Code Pill */}
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-3 text-right self-start sm:self-auto">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono block">PNR NUMBER</span>
            <span className="text-xl sm:text-2xl font-black text-cyan-400 font-mono tracking-wider">{booking.pnr}</span>
          </div>
        </div>

        {/* Journey Details Grid */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-dashed border-slate-200">
            {/* FROM & PICKUP */}
            <div className="space-y-2">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-700 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-cyan-600" />
                <span>BOARDING POINT</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{booking.selectedPickup.name}</h3>
              <p className="text-xs text-slate-500">{booking.selectedPickup.landmark}</p>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-cyan-50 text-cyan-900 font-bold text-xs">
                <Clock className="w-3.5 h-3.5 text-cyan-600" />
                <span>Reporting Time: {booking.selectedPickup.time}</span>
              </div>
            </div>

            {/* BUS & DATE */}
            <div className="space-y-2 md:text-center">
              <div className="flex items-center md:justify-center space-x-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>TRAVEL DATE</span>
              </div>
              <h3 className="text-lg font-black text-slate-900">{booking.travelDate}</h3>
              <p className="text-xs text-slate-600 font-medium">{booking.busName}</p>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-mono font-bold">
                {booking.busNumber}
              </span>
            </div>

            {/* TO & DROP */}
            <div className="space-y-2 md:text-right">
              <div className="flex items-center md:justify-end space-x-1.5 text-xs font-bold text-indigo-700 uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>DROPPING POINT</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{booking.selectedDrop.name}</h3>
              <p className="text-xs text-slate-500">{booking.selectedDrop.landmark}</p>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-900 font-bold text-xs">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                <span>Expected Arrival: {booking.selectedDrop.time}</span>
              </div>
            </div>
          </div>

          {/* Passenger & Berths Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              PASSENGER & BERTH ALLOCATION ({booking.passengers.length} Berth{booking.passengers.length > 1 ? 's' : ''})
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-4">#</th>
                    <th className="py-2.5 px-4">Passenger Name</th>
                    <th className="py-2.5 px-4">Age / Gender</th>
                    <th className="py-2.5 px-4">Berth No.</th>
                    <th className="py-2.5 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {booking.passengers.map((p, idx) => (
                    <tr key={p.seatId} className="hover:bg-slate-50/60 font-medium">
                      <td className="py-3 px-4 text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4 font-bold text-slate-900">{p.fullName}</td>
                      <td className="py-3 px-4 text-slate-600">{p.age} yrs • {p.gender.toUpperCase()}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-bold text-xs font-mono">
                          Berth {p.seatNumber} ({p.seatNumber.startsWith('L') ? 'Lower' : 'Upper'})
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className="text-emerald-600 font-bold">CONFIRMED</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment & QR Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-slate-200 items-center">
            
            {/* QR Code */}
            <div className="md:col-span-4 flex items-center space-x-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div className="w-16 h-16 bg-white p-1 rounded-xl border border-slate-300 shadow-2xs flex items-center justify-center">
                <QrCode className="w-14 h-14 text-slate-900" />
              </div>
              <div className="text-[11px] text-slate-600">
                <p className="font-bold text-slate-900">Digital Conductor Scan</p>
                <p>Present at boarding time</p>
                <p className="font-mono text-slate-400 mt-0.5">{booking.paymentId}</p>
              </div>
            </div>

            {/* Payment Breakdown */}
            <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-4 rounded-2xl">
              <div>
                <p className="text-[11px] text-slate-400 uppercase">Paid via Razorpay ({booking.paymentMethod.toUpperCase()})</p>
                <p className="text-2xl font-black text-cyan-400">₹{booking.totalFare.toLocaleString('en-IN')}</p>
                <p className="text-[11px] text-slate-400">Primary Contact: {booking.primaryContact.phone}</p>
              </div>

              <div className="text-left sm:text-right text-xs space-y-0.5">
                <p className="font-semibold text-slate-300">Office Helpline: +91 {TRAVEL_AGENCY_INFO.contactNumber}</p>
                <p className="text-slate-400 text-[11px]">Raichur Booking Office</p>
              </div>
            </div>

          </div>

          {/* Important Passenger Terms */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-[11px] text-amber-900 space-y-1">
            <p className="font-bold flex items-center space-x-1">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
              <span>Important Travel Guidelines:</span>
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-amber-800">
              <li>Please report at the boarding point at least 15 minutes before departure.</li>
              <li>Carry a valid Government photo ID proof (Aadhaar, Voter ID, Driving License).</li>
              <li>For any bus location updates or assistance, call Raichur Control Room: <strong>+91 9441226951</strong>.</li>
            </ul>
          </div>

        </div>

      </div>

      {/* Bottom Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 print:hidden">
        <button
          type="button"
          onClick={onBookAnother}
          className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center space-x-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Book Another Ticket</span>
        </button>

        {onCancelBooking && booking.status === 'CONFIRMED' && (
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Are you sure you want to cancel PNR ${booking.pnr}?`)) {
                onCancelBooking(booking.pnr);
              }
            }}
            className="text-xs text-red-600 hover:text-red-700 font-bold underline cursor-pointer"
          >
            Cancel this Booking
          </button>
        )}
      </div>

    </div>
  );
};
