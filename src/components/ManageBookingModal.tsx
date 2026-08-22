import React, { useState } from 'react';
import { Booking } from '../types';
import { Ticket, Search, X, CheckCircle2, Clock, MapPin, AlertCircle, ArrowRight, User } from 'lucide-react';
import { TRAVEL_AGENCY_INFO } from '../data/travelData';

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

        {/* Search Bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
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
                className="w-full bg-white border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-slate-900 font-medium focus:ring-2 focus:ring-cyan-500 focus:outline-none"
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
              return (
                <div
                  key={booking.id}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white hover:border-slate-300 transition-all shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-sm font-black text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-lg border border-cyan-200">
                        {booking.pnr}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          isConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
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
                        <MapPin className="w-3.5 h-3.5 text-cyan-600" />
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

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <span className="text-sm font-black text-slate-900">
                      Total Fare: ₹{booking.totalFare.toLocaleString('en-IN')}
                    </span>

                    <div className="flex items-center space-x-2">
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
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to cancel booking ${booking.pnr}?`)) {
                              onCancelBooking(booking.pnr);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-center text-xs text-slate-500">
          Need cancellation help or rescheduling? Call Raichur Office: <strong>+91 {TRAVEL_AGENCY_INFO.contactNumber}</strong>
        </div>

      </div>
    </div>
  );
};
