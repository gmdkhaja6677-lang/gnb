import React, { useState } from 'react';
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
  FileText,
  RotateCcw,
  XCircle,
  Info,
  X,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { 
  TRAVEL_AGENCY_INFO, 
  CANCELLATION_REFUND_POLICY, 
  evaluateCancellationEligibility 
} from '../data/travelData';
import { triggerBookingSmsNotification, generateBookingSmsContent } from '../utils/smsService';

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
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [isSendingSms, setIsSendingSms] = useState(false);
  const isCancelled = booking.status === 'CANCELLED';

  const eligibility = evaluateCancellationEligibility(
    booking.travelDate,
    booking.selectedPickup?.time,
    booking.totalFare
  );

  const handleTriggerSms = async () => {
    setIsSendingSms(true);
    await triggerBookingSmsNotification(booking, 500);
    setIsSendingSms(false);
  };

  const handlePrint = () => {
    // If inside an iframe (like AI Studio preview), standard window.print() might be sandboxed or ignored
    try {
      window.print();
    } catch {
      // Fallback
    }

    // Also provide dedicated printable popup window fallback
    const printCard = document.getElementById('printable-ticket-card');
    if (!printCard) return;

    try {
      const printWindow = window.open('', '_blank', 'width=850,height=900');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>GNB Unique Travels - E-Ticket (${booking.pnr})</title>
              <meta charset="utf-8" />
              <meta name="viewport" content="width=device-width, initial-scale=1.0" />
              <link rel="preconnect" href="https://fonts.googleapis.com">
              <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
              <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
              <script src="https://cdn.tailwindcss.com"></script>
              <style>
                body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #ffffff; color: #0f172a; padding: 20px; }
                @media print {
                  body { padding: 0; }
                  .no-print { display: none !important; }
                  #ticket-container { border: 1px solid #cbd5e1 !important; box-shadow: none !important; }
                }
              </style>
            </head>
            <body>
              <div class="no-print mb-4 flex items-center justify-between bg-slate-900 text-white p-4 rounded-xl">
                <div>
                  <h3 class="font-bold text-sm">GNB Official E-Ticket Pass</h3>
                  <p class="text-xs text-slate-300">Click the button below to print or save as PDF.</p>
                </div>
                <button onclick="window.print()" style="background:#06b6d4;color:#ffffff;font-weight:bold;padding:8px 18px;border-radius:10px;cursor:pointer;border:none;">
                  🖨️ Print Now / Save PDF
                </button>
              </div>
              <div id="ticket-container" class="max-w-3xl mx-auto">
                ${printCard.innerHTML}
              </div>
              <script>
                setTimeout(() => {
                  window.focus();
                  window.print();
                }, 600);
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
      }
    } catch {
      // Ignored if popup blocked
    }
  };

  const handleWhatsAppShare = () => {
    const message = `*GNB UNIQUE TRAVELS - E-TICKET*\nWebsite: https://www.gnbbus.in\nStatus: ${booking.status}\nPNR: ${booking.pnr}\nRoute: ${booking.fromCity} ➔ ${booking.toCity}\nDate: ${booking.travelDate}\nBoarding: ${booking.selectedPickup.name} at ${booking.selectedPickup.time}\nDrop: ${booking.selectedDrop.name}\nBerths: ${booking.passengers.map((p) => p.seatNumber).join(', ')}\nHelpline: +91 9441226951`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleConfirmCancel = () => {
    if (onCancelBooking) {
      onCancelBooking(booking.pnr);
    }
    setShowCancelModal(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Banner (Confirmed vs Cancelled) */}
      {!isCancelled ? (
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
              onClick={handleTriggerSms}
              disabled={isSendingSms}
              className="px-4 py-2.5 rounded-xl bg-cyan-900/60 hover:bg-cyan-950 text-white font-bold text-xs sm:text-sm border border-cyan-400/40 transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
              title="Simulate sending SMS notification with PNR & travel details"
            >
              <MessageSquare className="w-4 h-4 text-cyan-300" />
              <span>{isSendingSms ? 'Sending SMS...' : '📱 Simulate SMS Alert'}</span>
            </button>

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
      ) : (
        <div className="bg-gradient-to-r from-rose-700 via-red-600 to-amber-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 print:hidden">
          <div className="flex items-center space-x-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
              <XCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <span className="px-3 py-1 rounded-full bg-black/30 text-rose-100 text-xs font-bold uppercase tracking-wider">
                Ticket Cancelled
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">Booking Cancelled</h1>
              <p className="text-xs sm:text-sm text-rose-100 mt-0.5">
                Full 100% refund of <strong className="text-white">₹{booking.totalFare.toLocaleString('en-IN')}</strong> will be credited within a <strong>24-hour cycle</strong> to your original payment method ({booking.paymentMethod.toUpperCase()}).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm border border-white/30 transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Boarding Pass Physical Ticket Style Card */}
      <div 
        id="printable-ticket-card"
        className={`bg-white rounded-3xl border-2 shadow-2xl overflow-hidden print:border-none print:shadow-none relative ${
          isCancelled ? 'border-rose-300' : 'border-slate-300'
        }`}
      >
        
        {/* Cancelled Watermark Stamp */}
        {isCancelled && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-10 overflow-hidden">
            <div className="border-8 border-rose-600/30 text-rose-600/30 font-black text-6xl sm:text-8xl tracking-widest uppercase rotate-[-20deg] px-8 py-4 rounded-3xl select-none">
              CANCELLED
            </div>
          </div>
        )}

        {/* Ticket Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-black shadow-lg ${
              isCancelled ? 'bg-rose-600' : 'bg-cyan-600'
            }`}>
              <Bus className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">GNB UNIQUE TRAVELS</h2>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  isCancelled ? 'bg-rose-900 text-rose-300' : 'bg-cyan-900 text-cyan-300'
                }`}>
                  {isCancelled ? 'Cancelled Ticket' : 'Official E-Ticket'}
                </span>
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
                        <span className={`px-2.5 py-1 rounded-lg font-bold text-xs font-mono ${
                          isCancelled ? 'bg-slate-100 text-slate-500 line-through' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          Berth {p.seatNumber} ({p.seatNumber.startsWith('L') ? 'Lower' : 'Upper'})
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <span className={`font-bold ${isCancelled ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {booking.status}
                        </span>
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
                <QrCode className={`w-14 h-14 ${isCancelled ? 'text-slate-400 opacity-40' : 'text-slate-900'}`} />
              </div>
              <div className="text-[11px] text-slate-600">
                <p className="font-bold text-slate-900">
                  {isCancelled ? 'Cancelled Reference' : 'Digital Conductor Scan'}
                </p>
                <p>{isCancelled ? 'Refund 24hr SLA' : 'Present at boarding time'}</p>
                <p className="font-mono text-slate-400 mt-0.5">{booking.paymentId}</p>
              </div>
            </div>

            {/* Payment Breakdown */}
            <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 text-white p-4 rounded-2xl">
              <div>
                <p className="text-[11px] text-slate-400 uppercase">
                  {isCancelled ? '100% Refund (24hr cycle)' : 'Paid via'} Razorpay ({booking.paymentMethod.toUpperCase()})
                </p>
                <p className={`text-2xl font-black ${isCancelled ? 'text-rose-400' : 'text-cyan-400'}`}>
                  ₹{booking.totalFare.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-slate-400">Primary Contact: {booking.primaryContact.phone}</p>
              </div>

              <div className="text-left sm:text-right text-xs space-y-0.5">
                <p className="font-semibold text-slate-300">Office Helpline: +91 {TRAVEL_AGENCY_INFO.contactNumber}</p>
                <p className="text-slate-400 text-[11px]">Raichur Booking Office</p>
              </div>
            </div>

          </div>

          {/* Cancellation Policy Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-700 space-y-2">
            <div className="flex items-center space-x-1.5 font-bold text-slate-900">
              <Info className="w-4 h-4 text-cyan-600" />
              <span>GNB Unique Travels Cancellation & 24hr Refund Policy:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
              <div className="flex items-start space-x-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-slate-800">Before 1 Hour of Departure:</strong>
                  <p>100% Full Refund (0% cancellation charges). Credited within a 24-hour cycle.</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 bg-white p-2.5 rounded-xl border border-slate-200">
                <span className="w-2 h-2 rounded-full bg-rose-500 mt-1 shrink-0" />
                <div>
                  <strong className="text-slate-800">Within 1 Hour or Post Departure:</strong>
                  <p>Cancellations not accepted / strictly non-refundable.</p>
                </div>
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

        {onCancelBooking && !isCancelled && (
          eligibility.canCancel ? (
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="px-4 py-2.5 rounded-2xl border border-rose-300 bg-white hover:bg-rose-50 text-xs text-rose-600 hover:text-rose-700 font-bold transition-all flex items-center space-x-1.5 cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Cancel this Booking (Full 100% Refund)</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-slate-500 font-medium">Non-cancellable within 1 hr of departure</span>
              <button
                type="button"
                disabled
                className="px-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-100 text-xs text-slate-400 font-bold cursor-not-allowed flex items-center space-x-1.5 opacity-70"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Cancel Not Available (&lt;1h)</span>
              </button>
            </div>
          )
        )}
      </div>

      {/* Dedicated Cancel Modal for TicketPass */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-5 animate-scale-up text-slate-800">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-slate-900">Cancel Ticket Booking?</h3>
              <p className="text-xs text-slate-500">
                You are cancelling &gt; 1 hr before departure. PNR <strong className="font-mono text-slate-900">{booking.pnr}</strong> is eligible for a full 100% refund.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Route:</span>
                <span className="font-bold text-slate-900">{booking.fromCity} ➔ {booking.toCity}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Travel Date:</span>
                <span className="font-bold text-slate-900">{booking.travelDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Passengers:</span>
                <span className="font-bold text-slate-900">{booking.passengers.length} Berth(s) ({booking.passengers.map(p => p.seatNumber).join(', ')})</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-emerald-700 font-bold">
                <span>100% Refund Amount:</span>
                <span>₹{booking.totalFare.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-500 pt-0.5">
                <span>Refund Settlement Cycle:</span>
                <span className="font-semibold text-emerald-700">Within 24 Hours</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-[11px] text-emerald-900">
              <p className="font-bold">24-Hour Refund Guarantee:</p>
              <p className="mt-0.5">Full ₹{booking.totalFare.toLocaleString('en-IN')} will be credited back to your original payment method within a 24-hour cycle.</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="py-3 px-4 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer transition-all"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-md cursor-pointer transition-all flex items-center justify-center space-x-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Yes, Cancel & Refund</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
