import React, { useState, useEffect } from 'react';
import { 
  CityId, 
  Seat, 
  BusTrip, 
  RouteStop, 
  PassengerInfo, 
  Booking,
  SmsNotification
} from './types';
import { 
  TRAVEL_AGENCY_INFO, 
  BUS_TRIPS, 
  generateInitialSeats, 
  RAICHUR_TO_BLR_STOPS, 
  BLR_TO_RAICHUR_STOPS,
  CITY_OPTIONS
} from './data/travelData';
import { triggerBookingSmsNotification, subscribeToSmsNotifications } from './utils/smsService';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { SeatLayout } from './components/SeatLayout';
import { BoardingDropSelector } from './components/BoardingDropSelector';
import { PassengerForm } from './components/PassengerForm';
import { RazorpayModal } from './components/RazorpayModal';
import { TicketPass } from './components/TicketPass';
import { ManageBookingModal } from './components/ManageBookingModal';
import { OperatorManifestModal } from './components/OperatorManifestModal';
import { GeminiAssistantModal } from './components/GeminiAssistantModal';
import { FloatingAiButton } from './components/FloatingAiButton';
import { RouteMapInfo } from './components/RouteMapInfo';
import { Footer } from './components/Footer';
import { SmsNotificationToast } from './components/SmsNotificationToast';
import { 
  Bus, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Star, 
  RotateCcw,
  CheckCircle2,
  Calendar
} from 'lucide-react';

export default function App() {
  // SMS Notification Simulation State
  const [activeSms, setActiveSms] = useState<SmsNotification | null>(null);

  // Subscribe to SMS notification stream
  useEffect(() => {
    const unsubscribe = subscribeToSmsNotifications((sms) => {
      setActiveSms(sms);
    });
    return unsubscribe;
  }, []);
  // Navigation & Search State
  const [fromCity, setFromCity] = useState<CityId>('raichur');
  const [toCity, setToCity] = useState<CityId>('bangalore');
  const [travelDate, setTravelDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  // Selected Bus Trip
  const isRaichurToBlr = fromCity === 'raichur' || fromCity === 'mantralayam' || fromCity === 'yemmiganur' || fromCity === 'adoni';
  const currentTrip: BusTrip = isRaichurToBlr ? BUS_TRIPS[0] : BUS_TRIPS[1];

  // Dynamic Seats (36 Berths)
  const [seats, setSeats] = useState<Seat[]>(() =>
    generateInitialSeats(currentTrip.id, travelDate)
  );
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);

  // Boarding & Drop Stops
  const currentPickups = isRaichurToBlr ? RAICHUR_TO_BLR_STOPS.pickups : BLR_TO_RAICHUR_STOPS.pickups;
  const currentDrops = isRaichurToBlr ? RAICHUR_TO_BLR_STOPS.drops : BLR_TO_RAICHUR_STOPS.drops;

  const [selectedPickup, setSelectedPickup] = useState<RouteStop | null>(currentPickups[0]);
  const [selectedDrop, setSelectedDrop] = useState<RouteStop | null>(currentDrops[currentDrops.length - 1]);

  // Passengers & Primary Contact
  const [passengers, setPassengers] = useState<PassengerInfo[]>([]);
  const [primaryContact, setPrimaryContact] = useState({
    fullName: '',
    phone: '',
    email: '',
  });

  // Modals & Active Views
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [showManageBookingModal, setShowManageBookingModal] = useState(false);
  const [showOperatorModal, setShowOperatorModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // Active Ticket View (After Payment or when looking up PNR)
  const [activeTicket, setActiveTicket] = useState<Booking | null>(null);

  // Stored Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('gnb_bookings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not read saved bookings:', e);
    }
    return [];
  });

  // Sync bookings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gnb_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.warn('Could not save bookings to storage:', e);
    }
  }, [bookings]);

  // Notification toast for cancellations or errors
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ type, text });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  // Re-generate seats and default stops when trip, date, or bookings change
  useEffect(() => {
    const baseSeats = generateInitialSeats(currentTrip.id, travelDate);
    // Mark seats booked by user's confirmed bookings for this trip & date
    const bookedSeatMap = new Map<string, 'male' | 'female'>();
    bookings
      .filter((b) => b.tripId === currentTrip.id && b.travelDate === travelDate && b.status === 'CONFIRMED')
      .forEach((b) => {
        b.passengers.forEach((p) => {
          bookedSeatMap.set(p.seatNumber, p.gender === 'female' ? 'female' : 'male');
        });
      });

    const updatedSeats = baseSeats.map((s) => {
      const bookedGender = bookedSeatMap.get(s.number);
      if (bookedGender) {
        return {
          ...s,
          status: bookedGender === 'female' ? ('booked_female' as const) : ('booked_male' as const),
          genderReserved: bookedGender,
        };
      }
      return s;
    });

    setSeats(updatedSeats);
    setSelectedSeatIds([]);
    setPassengers([]);
    setSelectedPickup(currentPickups[0]);
    setSelectedDrop(currentDrops[currentDrops.length - 1]);
  }, [currentTrip.id, travelDate, bookings]);

  // Seat toggle handler
  const handleSeatToggle = (seat: Seat) => {
    if (selectedSeatIds.includes(seat.id)) {
      // Remove seat
      setSelectedSeatIds((prev) => prev.filter((id) => id !== seat.id));
      setPassengers((prev) => prev.filter((p) => p.seatId !== seat.id));
    } else {
      if (selectedSeatIds.length >= 6) {
        showToast('You can select a maximum of 6 berths per booking.', 'error');
        return;
      }
      // Add seat
      setSelectedSeatIds((prev) => [...prev, seat.id]);
      setPassengers((prev) => [
        ...prev,
        {
          seatId: seat.id,
          seatNumber: seat.number,
          fullName: '',
          age: '',
          gender: 'male',
        },
      ]);
    }
  };

  const handlePassengerChange = (index: number, updated: Partial<PassengerInfo>) => {
    setPassengers((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], ...updated };
      return copy;
    });
  };

  const handleContactChange = (field: 'fullName' | 'phone' | 'email', value: string) => {
    setPrimaryContact((prev) => ({ ...prev, [field]: value }));
  };

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const scrollToSeatLayout = () => {
    const el = document.getElementById('seat-booking-section');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Payment Proceed Handlers
  const [currentDiscount, setCurrentDiscount] = useState(0);
  const handleProceedToPayment = (discountAmount: number) => {
    setCurrentDiscount(discountAmount);
    setShowRazorpayModal(true);
  };

  const handlePaymentSuccess = ({ paymentId, method }: { paymentId: string; method: 'upi' | 'card' | 'netbanking' | 'wallet' }) => {
    setShowRazorpayModal(false);

    const baseFare = selectedSeatIds.length * 1200;
    const gst = Math.round((baseFare - currentDiscount) * 0.05);
    const totalFare = Math.max(0, baseFare - currentDiscount + gst);
    const randomPnrNumber = Math.floor(10000 + Math.random() * 90000);
    const pnr = `GNB-RC-${randomPnrNumber}`;

    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      pnr,
      tripId: currentTrip.id,
      busName: currentTrip.busName,
      busNumber: currentTrip.busNumber,
      fromCity: currentTrip.fromCityName,
      toCity: currentTrip.toCityName,
      travelDate,
      departureTime: currentTrip.departureTime,
      arrivalTime: currentTrip.arrivalTime,
      selectedPickup: selectedPickup || currentPickups[0],
      selectedDrop: selectedDrop || currentDrops[0],
      passengers,
      primaryContact,
      baseFare,
      discount: currentDiscount,
      tax: gst,
      totalFare,
      paymentMethod: method,
      paymentId,
      status: 'CONFIRMED',
      bookedAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    setActiveTicket(newBooking);
    showToast(`Booking ${pnr} confirmed successfully!`, 'success');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Mock function: Trigger SMS notification simulation with PNR and travel details
    triggerBookingSmsNotification(newBooking, 800);
  };

  const handleCancelBooking = (pnrToCancel: string) => {
    const targetBooking = bookings.find((b) => b.pnr === pnrToCancel);
    setBookings((prev) =>
      prev.map((b) => (b.pnr === pnrToCancel ? { ...b, status: 'CANCELLED' } : b))
    );
    if (activeTicket?.pnr === pnrToCancel) {
      setActiveTicket((prev) => (prev ? { ...prev, status: 'CANCELLED' } : null));
    }
    const refundAmt = targetBooking ? targetBooking.totalFare : 0;
    showToast(`Booking ${pnrToCancel} cancelled. Full refund of ₹${refundAmt.toLocaleString('en-IN')} initiated (credited within 24hr cycle).`, 'success');
  };

  const handleBookAnother = () => {
    setActiveTicket(null);
    setSelectedSeatIds([]);
    setPassengers([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finalBaseFare = selectedSeatIds.length * 1200;
  const finalGst = Math.round((finalBaseFare - currentDiscount) * 0.05);
  const payableAmount = Math.max(0, finalBaseFare - currentDiscount + finalGst);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Top Navigation Bar */}
      <Header
        onOpenManageBooking={() => setShowManageBookingModal(true)}
        onOpenAiAssistant={() => setShowAiModal(true)}
        onOpenOperatorPortal={() => setShowOperatorModal(true)}
        onBookSeatClick={handleBookAnother}
        activeBookingsCount={bookings.filter((b) => b.status === 'CONFIRMED').length}
      />

      <main className="flex-1">
        {/* If Active Ticket is being viewed, show the confirmed Ticket Pass */}
        {activeTicket ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <TicketPass
              booking={activeTicket}
              onBookAnother={handleBookAnother}
              onCancelBooking={handleCancelBooking}
            />
          </div>
        ) : (
          <>
            {/* Raazim-Style Hero Banner & Floating Search */}
            <HeroSearch
              fromCity={fromCity}
              toCity={toCity}
              travelDate={travelDate}
              onFromCityChange={setFromCity}
              onToCityChange={setToCity}
              onDateChange={setTravelDate}
              onSwapCities={handleSwapCities}
              onSearchSubmit={scrollToSeatLayout}
            />

            {/* Daily Bus Trip Card & Features */}
            <section id="seat-booking-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              
              {/* Bus Details Header Card */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl mb-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  
                  {/* Bus Identification & Schedule */}
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-2xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
                      <Bus className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl sm:text-2xl font-bold text-white">{currentTrip.busName}</h2>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
                          {currentTrip.busNumber}
                        </span>
                        <div className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-xs font-bold">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{currentTrip.rating}</span>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                        {currentTrip.busType} • Daily 9:00 PM Express
                      </p>

                      {/* Timeline Bar */}
                      <div className="flex items-center space-x-4 mt-4 text-xs">
                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Departs</span>
                          <span className="text-sm font-black text-white">{currentTrip.departureTime}</span>
                          <span className="text-slate-400 text-[11px] block">{currentTrip.fromCityName}</span>
                        </div>

                        <div className="flex items-center space-x-1.5 text-slate-500 font-mono text-[11px]">
                          <div className="w-6 h-0.5 bg-slate-700" />
                          <span>{currentTrip.duration}</span>
                          <div className="w-6 h-0.5 bg-slate-700" />
                        </div>

                        <div>
                          <span className="text-[10px] text-slate-400 uppercase font-bold block">Expected Arrival</span>
                          <span className="text-sm font-black text-cyan-400">{currentTrip.arrivalTime}</span>
                          <span className="text-slate-400 text-[11px] block">{currentTrip.toCityName}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price & Availability Pill */}
                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-center border-t lg:border-t-0 border-slate-700 pt-4 lg:pt-0">
                    <div className="lg:text-right">
                      <span className="text-xs text-slate-400">All-Inclusive Berth Fare</span>
                      <p className="text-3xl font-black text-white">₹{currentTrip.fare.toLocaleString('en-IN')}</p>
                      <span className="text-[11px] text-emerald-400 font-semibold">
                        {36 - selectedSeatIds.length} Berths Available
                      </span>
                    </div>

                    <div className="mt-2 text-right">
                      <span className="text-[11px] text-slate-400 block">Office Helpline:</span>
                      <span className="text-xs font-bold text-cyan-400">+91 {TRAVEL_AGENCY_INFO.contactNumber}</span>
                    </div>
                  </div>

                </div>

                {/* Features pills */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap gap-2">
                  {currentTrip.features.map((f, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl bg-slate-800/80 text-slate-300 text-xs font-medium border border-slate-700"
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* STEP 1: RedBus-Style 2+1 Sleeper Seat Layout */}
              <div className="space-y-8">
                <SeatLayout
                  trip={currentTrip}
                  seats={seats}
                  selectedSeatIds={selectedSeatIds}
                  onSeatToggle={handleSeatToggle}
                  maxSeats={6}
                />

                {/* STEP 2 & 3: Boarding/Drop Selector & Passenger Details (Shown when seats selected) */}
                {selectedSeatIds.length > 0 ? (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Boarding and Drop Points */}
                    <BoardingDropSelector
                      pickups={currentPickups}
                      drops={currentDrops}
                      selectedPickup={selectedPickup}
                      selectedDrop={selectedDrop}
                      onSelectPickup={setSelectedPickup}
                      onSelectDrop={setSelectedDrop}
                      travelDate={travelDate}
                    />

                    {/* Passenger Information Form & Price Breakdown */}
                    <PassengerForm
                      selectedSeatIds={selectedSeatIds}
                      passengers={passengers}
                      primaryContact={primaryContact}
                      selectedPickup={selectedPickup}
                      selectedDrop={selectedDrop}
                      travelDate={travelDate}
                      onPassengerChange={handlePassengerChange}
                      onContactChange={handleContactChange}
                      onProceedToPayment={handleProceedToPayment}
                    />

                  </div>
                ) : (
                  <div className="p-8 text-center bg-slate-800/40 rounded-3xl border border-dashed border-slate-700">
                    <p className="text-sm text-slate-400">
                      👈 Click on any available green sleeper berth above to begin selecting your seats.
                    </p>
                  </div>
                )}
              </div>

            </section>

            {/* Route Timeline & Visual Highlights */}
            <RouteMapInfo />
          </>
        )}
      </main>

      {/* Razorpay Payment Gateway Modal */}
      {showRazorpayModal && (
        <RazorpayModal
          amount={payableAmount}
          customerName={primaryContact.fullName || 'GNB Passenger'}
          customerPhone={primaryContact.phone || '9441226951'}
          customerEmail={primaryContact.email || 'bookings@gnbuniquetravels.com'}
          pnr={`GNB-RC-Preview`}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setShowRazorpayModal(false)}
        />
      )}

      {/* Manage Booking / PNR Lookup Modal */}
      <ManageBookingModal
        isOpen={showManageBookingModal}
        onClose={() => setShowManageBookingModal(false)}
        bookings={bookings}
        onViewTicket={(b) => {
          setActiveTicket(b);
          setShowManageBookingModal(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onCancelBooking={handleCancelBooking}
      />

      {/* Operator Manifest / Driver Chart Modal */}
      <OperatorManifestModal
        isOpen={showOperatorModal}
        onClose={() => setShowOperatorModal(false)}
        bookings={bookings}
      />

      {/* Gemini AI Assistant Modal */}
      <GeminiAssistantModal
        isOpen={showAiModal}
        onClose={() => setShowAiModal(false)}
      />

      {/* Floating Gemini AI Chat Button */}
      <FloatingAiButton onClick={() => setShowAiModal(true)} />

      {/* Simulated SMS Notification Alert */}
      <SmsNotificationToast
        sms={activeSms}
        onDismiss={() => setActiveSms(null)}
      />

      {/* Floating Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-bounce-in max-w-md w-full px-4 pointer-events-none">
          <div
            className={`pointer-events-auto p-4 rounded-2xl shadow-2xl border flex items-center justify-between gap-3 ${
              toastMessage.type === 'success'
                ? 'bg-emerald-900/95 text-emerald-50 border-emerald-500/50 backdrop-blur-md'
                : 'bg-rose-900/95 text-rose-50 border-rose-500/50 backdrop-blur-md'
            }`}
          >
            <div className="flex items-center space-x-2.5">
              {toastMessage.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              ) : (
                <RotateCcw className="w-5 h-5 text-rose-400 shrink-0" />
              )}
              <p className="text-xs font-semibold leading-relaxed">{toastMessage.text}</p>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-xs text-white/70 hover:text-white px-2 py-1 rounded-lg bg-white/10 shrink-0 cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Comprehensive Footer */}
      <Footer
        onOpenAiAssistant={() => setShowAiModal(true)}
        onOpenManageBooking={() => setShowManageBookingModal(true)}
      />

    </div>
  );
}
