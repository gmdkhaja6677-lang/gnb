import React, { useState } from 'react';
import { PassengerInfo, RouteStop } from '../types';
import { User, Phone, Mail, Tag, ShieldCheck, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';

interface PassengerFormProps {
  selectedSeatIds: string[];
  passengers: PassengerInfo[];
  primaryContact: {
    fullName: string;
    phone: string;
    email: string;
  };
  selectedPickup: RouteStop | null;
  selectedDrop: RouteStop | null;
  travelDate: string;
  onPassengerChange: (index: number, updated: Partial<PassengerInfo>) => void;
  onContactChange: (field: 'fullName' | 'phone' | 'email', value: string) => void;
  onProceedToPayment: (discountAmount: number, promoCode: string) => void;
}

export const PassengerForm: React.FC<PassengerFormProps> = ({
  selectedSeatIds,
  passengers,
  primaryContact,
  selectedPickup,
  selectedDrop,
  travelDate,
  onPassengerChange,
  onContactChange,
  onProceedToPayment,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [formErrors, setFormErrors] = useState<string[]>([]);

  const baseFare = selectedSeatIds.length * 1200;
  const gst = Math.round((baseFare - discount) * 0.05); // 5% GST on bus travel
  const totalAmount = Math.max(0, baseFare - discount + gst);

  const handleApplyPromo = () => {
    setPromoError('');
    const code = promoInput.trim().toUpperCase();
    if (code === 'GNB100' || code === 'FIRST100') {
      const disc = Math.min(100 * selectedSeatIds.length, 300);
      setDiscount(disc);
      setAppliedPromo(code);
    } else if (code === 'MANTRALAYAM' || code === 'TEMPLE50') {
      const disc = 50 * selectedSeatIds.length;
      setDiscount(disc);
      setAppliedPromo(code);
    } else if (code) {
      setPromoError('Invalid coupon code. Try GNB100 or MANTRALAYAM');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setDiscount(0);
    setPromoInput('');
    setPromoError('');
  };

  const handleQuickFill = () => {
    onContactChange('fullName', 'Khaja Mohammed');
    onContactChange('phone', '9441226951');
    onContactChange('email', 'gmdkhaja6677@gmail.com');
    passengers.forEach((p, idx) => {
      onPassengerChange(idx, {
        fullName: idx === 0 ? 'Khaja Mohammed' : `Passenger ${idx + 1}`,
        age: idx === 0 ? '32' : '28',
        gender: 'male',
      });
    });
  };

  const validateAndProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];

    if (!primaryContact.fullName.trim()) {
      errors.push('Please enter primary contact name.');
    }
    if (!primaryContact.phone.trim() || primaryContact.phone.trim().length < 10) {
      errors.push('Please enter a valid 10-digit mobile number.');
    }
    if (!primaryContact.email.trim() || !primaryContact.email.includes('@')) {
      errors.push('Please enter a valid email address.');
    }

    passengers.forEach((p, index) => {
      if (!p.fullName.trim()) {
        errors.push(`Please enter name for passenger on seat ${p.seatNumber}.`);
      }
      if (!p.age || isNaN(Number(p.age)) || Number(p.age) < 1 || Number(p.age) > 100) {
        errors.push(`Please enter a valid age for passenger on seat ${p.seatNumber}.`);
      }
    });

    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors([]);
    onProceedToPayment(discount, appliedPromo || '');
  };

  return (
    <form onSubmit={validateAndProceed} className="bg-white rounded-3xl p-4 sm:p-8 border border-slate-200 shadow-xl space-y-8">
      
      {/* Header & Quick autofill demo button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Passenger & Contact Details</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Tickets & SMS tracking link will be sent to the primary contact details below.
          </p>
        </div>
        <button
          type="button"
          onClick={handleQuickFill}
          className="self-start sm:self-auto text-xs px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-all cursor-pointer flex items-center space-x-1"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
          <span>Quick Auto-Fill Sample</span>
        </button>
      </div>

      {/* Validation Errors alert */}
      {formErrors.length > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs sm:text-sm space-y-1">
          <div className="flex items-center space-x-1.5 font-bold">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span>Please fix the following details:</span>
          </div>
          <ul className="list-disc pl-6 space-y-0.5">
            {formErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Primary Contact Details */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Phone className="w-4 h-4 text-cyan-600" />
          <span>Primary Contact Information</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Contact Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name-input"
              type="text"
              required
              placeholder="e.g. Mohammed Khaja"
              value={primaryContact.fullName}
              onChange={(e) => onContactChange('fullName', e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mobile Number (SMS / WhatsApp) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">+91</span>
              <input
                id="contact-phone-input"
                type="tel"
                required
                maxLength={10}
                placeholder="9441226951"
                value={primaryContact.phone}
                onChange={(e) => onContactChange('phone', e.target.value.replace(/\D/g, ''))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-3.5 py-2.5 text-sm text-slate-900 font-mono focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email Address (For Ticket PDF) <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-email-input"
              type="email"
              required
              placeholder="e.g. yourname@gmail.com"
              value={primaryContact.email}
              onChange={(e) => onContactChange('email', e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Passenger Info for Each Selected Berth */}
      <div className="space-y-4 pt-4 border-t border-slate-100">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <User className="w-4 h-4 text-cyan-600" />
          <span>Berth Passenger Information ({passengers.length} Berth{passengers.length > 1 ? 's' : ''})</span>
        </h3>

        <div className="space-y-3">
          {passengers.map((passenger, index) => (
            <div key={passenger.seatId} className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-800 bg-cyan-100/80 px-2.5 py-1 rounded-lg">
                  Passenger {index + 1} • Berth {passenger.seatNumber}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Fare: ₹1,200
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-6">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Passenger Name (as per Govt ID)"
                    value={passenger.fullName}
                    onChange={(e) => onPassengerChange(index, { fullName: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    required
                    placeholder="Age"
                    value={passenger.age}
                    onChange={(e) => onPassengerChange(index, { age: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onPassengerChange(index, { gender: 'male' })}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        passenger.gender === 'male'
                          ? 'border-cyan-600 bg-cyan-600 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Male
                    </button>
                    <button
                      type="button"
                      onClick={() => onPassengerChange(index, { gender: 'female' })}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        passenger.gender === 'female'
                          ? 'border-pink-600 bg-pink-600 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      Female
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coupon Code Section */}
      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
            <Tag className="w-3.5 h-3.5 text-cyan-600" />
            <span>Have a Coupon / Promo Code?</span>
          </label>
          <span className="text-[11px] text-cyan-700 font-semibold">Try: GNB100 or MANTRALAYAM</span>
        </div>

        {appliedPromo ? (
          <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 text-emerald-800 px-3.5 py-2 rounded-xl text-xs">
            <span className="font-bold">✓ Coupon '{appliedPromo}' applied (-₹{discount})</span>
            <button
              type="button"
              onClick={handleRemovePromo}
              className="text-red-600 hover:text-red-700 font-bold underline ml-2 cursor-pointer"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Enter Promo Code"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase font-bold text-slate-800 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleApplyPromo}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl cursor-pointer transition-all"
            >
              Apply
            </button>
          </div>
        )}
        {promoError && <p className="text-[11px] text-red-600 font-medium">{promoError}</p>}
      </div>

      {/* Fare Calculation & Proceed to Razorpay Button */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <span className="text-sm text-slate-400">Base Fare ({passengers.length} Berth × ₹1,200)</span>
          <span className="text-sm font-semibold">₹{baseFare.toLocaleString('en-IN')}</span>
        </div>

        {discount > 0 && (
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-emerald-400">
            <span className="text-sm">Promo Discount ({appliedPromo})</span>
            <span className="text-sm font-bold">-₹{discount.toLocaleString('en-IN')}</span>
          </div>
        )}

        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-1">
            <span className="text-sm text-slate-400">GST (5% Bus Transport)</span>
            <span className="text-[10px] text-slate-500">(Included/itemized)</span>
          </div>
          <span className="text-sm font-semibold">₹{gst.toLocaleString('en-IN')}</span>
        </div>

        {/* Refund Policy Guarantee Badge */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-2xl p-3 flex items-start space-x-2.5 text-xs text-slate-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="leading-snug">
            <span className="text-white font-bold">100% Refund Guarantee: </span>
            <span className="text-slate-300">Full refund if cancelled up to 1 hour before scheduled departure. Refund credited within a 24-hour cycle. Cancellations within 1 hour not accepted.</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <p className="text-xs text-cyan-400 font-bold uppercase tracking-wider">Final Payable Amount</p>
            <p className="text-3xl font-black text-white">₹{totalAmount.toLocaleString('en-IN')}</p>
          </div>

          <button
            type="submit"
            id="proceed-to-razorpay-btn"
            className="px-6 sm:px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-cyan-500/25 flex items-center space-x-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Proceed to Razorpay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-400 pt-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>256-Bit SSL Encrypted Razorpay Gateway • Instant E-Ticket Confirmation</span>
        </div>
      </div>

    </form>
  );
};
