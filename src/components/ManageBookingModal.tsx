import React, { useState } from 'react';
import { Booking } from '../types';
import { 
  Ticket, 
  Search, 
  X, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  AlertCircle, 
  ArrowRight, 
  User, 
  AlertTriangle,
  RotateCcw,
  ShieldAlert,
  Info,
  Check,
  MessageSquare
} from 'lucide-react';
import { 
  TRAVEL_AGENCY_INFO, 
  CANCELLATION_REFUND_POLICY, 
  evaluateCancellationEligibility 
} from '../data/travelData';
import { triggerBookingSmsNotification } from '../utils/smsService';

interface ManageBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onViewTicket: (booking: Booking) => void;
  onCancelBooking: (pnr: string) => void;
}

export const ManageBookingModal: React.FC<ManageBookingModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onViewTicket,
  onCancelBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<Booking | null>(null);
  const [cancelSuccessMessage, setCancelSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredBookings = bookings.filter((b) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.trim().toLowerCase();
    return (
      b.pnr.toLowerCase().includes(query) ||
      b.primaryContact.phone.includes(query) ||
      b.primaryContact.fullName.toLowerCase().includes(query)
    );
  });

  const confirmCancellation = () => {
    if (!bookingToCancel) return;
    const pnr = bookingToCancel.pnr;
    const refundAmount = bookingToCancel.totalFare;
    onCancelBooking(pnr);
    setBookingToCancel(null);
    setCancelSuccessMessage(`Ticket ${pnr} cancelled successfully. Full 100% refund of ₹${refundAmount.toLocaleString('en-IN')} will be credited within a 24-hour cycle to your original payment method.`);
    setTimeout(() => {
      setCancelSuccessMessage(null);
    }, 8000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        id="manage-booking-dialog"
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[88vh]"
      >
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-600 flex items-center justify-center text-white font-bold">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Manage My Booking / PNR Status</h3>
              <p className="text-xs text-slate-400">View ticket details, download receipt, or cancel booking</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Policy Guarantee Banner */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center space-x-1.5">
            <Info className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
            <span><strong>Cancellation Policy:</strong> Full refund (100%) if cancelled <strong>≥ 1 hr before departure</strong>. Credited within <strong>24 hours</strong>.</span>
          </div>
        </div>

        {/* Success Alert Banner */}
        {cancelSuccessMessage && (
          <div className="bg-emerald-50 border-b border-emerald-200 p-4 text-xs font-semibold text-emerald-900 flex items-start space-x-2.5 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-bold">Cancellation Confirmed</p>
              <p className="text-emerald-700 mt-0.5">{cancelSuccessMessage}</p>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="p-4 sm:p-6 bg-white border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Enter PNR Number (e.g. GNB-RC-...) or 10-digit Mobile Number"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearched(true);
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-900 font-medium focus:ring-2 focus:ring-cyan-500 focus:bg-white focus:outline-none"
              />
            </div>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-3 py-3 text-xs font-semibold text-slate-500 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Bookings List */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {filteredBookings.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400">
                <Ticket className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-slate-800">No Bookings Found</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                {searchQuery
                  ? `We could not find any ticket matching "${searchQuery}". Please check your PNR or mobile number.`
                  : 'You have not made any bookings in this session yet. Book your seat above to view tickets here.'}
              </p>
            </div>
          ) : (
            filteredBookings.map((booking) => {
              const isConfirmed = booking.status === 'CONFIRMED';
              const eligibility = evaluateCancellationEligibility(
                booking.travelDate,
                booking.selectedPickup?.time,
                booking.totalFare
              );

              return (
                <div
                  key={booking.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all shadow-xs space-y-4 ${
                    isConfirmed 
                      ? 'border-slate-200 bg-white hover:border-slate-300' 
                      : 'border-rose-200 bg-rose-50/40 opacity-90'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-sm font-black text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-lg border border-cyan-200">
                        {booking.pnr}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          isConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800 font-black'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    <span className="text-xs text-slate-500 font-medium">
                      Travel Date: <strong className="text-slate-800">{booking.travelDate}</strong>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <p className="text-[11px] text-slate-400 uppercase font-bold">Route</p>
                      <p className="font-bold text-slate-800 mt-0.5">
                        {booking.fromCity} ➔ {booking.toCity}
                      </p>
                      <p className="text-slate-500 mt-1 flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                        <span>Pickup: {booking.selectedPickup.name} ({booking.selectedPickup.time})</span>
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] text-slate-400 uppercase font-bold">Berths & Passengers</p>
                      <p className="font-bold text-slate-800 mt-0.5">
                        Berths: {booking.passengers.map((p) => p.seatNumber).join(', ')} ({booking.passengers.length})
                      </p>
                      <p className="text-slate-500 mt-1">
                        Primary: {booking.primaryContact.fullName} ({booking.primaryContact.phone})
                      </p>
                    </div>
                  </div>

                  {/* Dynamic Cancellation Eligibility Notice for Confirmed Bookings */}
                  {isConfirmed && (
                    <div className={`p-2.5 rounded-xl text-xs flex items-center justify-between gap-2 ${
                      eligibility.canCancel
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-amber-50 border border-amber-200 text-amber-800'
                    }`}>
                      <div className="flex items-center space-x-1.5 min-w-0">
                        {eligibility.canCancel ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        )}
                        <span className="truncate">{eligibility.reason}</span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md shrink-0 ${
                        eligibility.canCancel ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                      }`}>
                        {eligibility.canCancel ? 'Full 100% Refund' : 'Non-Refundable'}
                      </span>
                    </div>
                  )}

                  {/* Status Banner for Cancelled Ticket */}
                  {!isConfirmed && (
                    <div className="bg-rose-100/80 border border-rose-200 rounded-xl p-2.5 text-xs text-rose-900 flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>This booking was cancelled. 100% refund of ₹{booking.totalFare.toLocaleString('en-IN')} has been initiated (24hr credit cycle).</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <span className="text-sm font-black text-slate-900">
                      Total Fare: ₹{booking.totalFare.toLocaleString('en-IN')}
                    </span>

                    <div className="flex items-center space-x-2">
                      {isConfirmed && (
                        <button
                          type="button"
                          onClick={() => triggerBookingSmsNotification(booking, 300)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-cyan-50 text-slate-700 hover:text-cyan-700 text-xs font-bold border border-slate-200 hover:border-cyan-300 transition-all cursor-pointer flex items-center space-x-1"
                          title="Simulate SMS Alert"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-cyan-600" />
                          <span>SMS Alert</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onViewTicket(booking);
                          onClose();
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all cursor-pointer flex items-center space-x-1"
                      >
                        <span>View Pass</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {isConfirmed && (
                        eligibility.canCancel ? (
                          <button
                            type="button"
                            onClick={() => setBookingToCancel(booking)}
                            className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 border border-rose-200 transition-all cursor-pointer flex items-center space-x-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Cancel Ticket</span>
                          </button>
                        ) : (
                          <div className="relative group">
                            <button
                              type="button"
                              disabled
                              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-slate-400 bg-slate-100 border border-slate-200 cursor-not-allowed flex items-center space-x-1 opacity-70"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Non-Cancellable (&lt;1h)</span>
                            </button>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* In-Modal Custom Confirmation Dialog */}
        {bookingToCancel && (
          <div className="absolute inset-0 z-20 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4 animate-scale-up">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>

              <div className="text-center space-y-1">
                <h4 className="text-lg font-bold text-slate-900">Confirm Ticket Cancellation</h4>
                <p className="text-xs text-slate-500">
                  PNR <strong className="font-mono text-slate-900">{bookingToCancel.pnr}</strong> is eligible for a full 100% refund.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-xs space-y-2">
                <div className="flex justify-between text-slate-600">
                  <span>Route:</span>
                  <span className="font-bold text-slate-900">{bookingToCancel.fromCity} ➔ {bookingToCancel.toCity}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Berths:</span>
                  <span className="font-bold text-slate-900">{bookingToCancel.passengers.map(p => p.seatNumber).join(', ')}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Paid Fare:</span>
                  <span className="font-bold text-slate-900">₹{bookingToCancel.totalFare.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-700 font-bold border-t border-slate-200 pt-1.5">
                  <span>Full Refund Amount (100%):</span>
                  <span>₹{bookingToCancel.totalFare.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-500 pt-0.5">
                  <span>Settlement SLA:</span>
                  <span className="font-semibold text-emerald-700">Credited within 24-Hour Cycle</span>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-[11px] text-emerald-900 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cancelled &gt; 1 hr before departure: Full ₹{bookingToCancel.totalFare.toLocaleString('en-IN')} will be refunded to your original payment method.</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingToCancel(null)}
                  className="py-2.5 px-4 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer transition-all"
                >
                  Keep Ticket
                </button>
                <button
                  type="button"
                  onClick={confirmCancellation}
                  className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white shadow-md cursor-pointer transition-all flex items-center justify-center space-x-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Yes, Cancel & Refund</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
          Need cancellation help or emergency assistance? Call Raichur Office: <strong>+91 {TRAVEL_AGENCY_INFO.contactNumber}</strong>
        </div>

      </div>
    </div>
  );
};
