import React, { useState } from 'react';
import { 
  CreditCard, 
  Smartphone, 
  Building2, 
  Wallet, 
  ShieldCheck, 
  X, 
  Lock, 
  CheckCircle, 
  QrCode, 
  Loader2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RazorpayModalProps {
  amount: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  pnr: string;
  onPaymentSuccess: (paymentDetails: { paymentId: string; method: 'upi' | 'card' | 'netbanking' | 'wallet' }) => void;
  onClose: () => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  amount,
  customerName,
  customerPhone,
  customerEmail,
  pnr,
  onPaymentSuccess,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'upi' | 'card' | 'netbanking' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState(`${customerPhone || '9441226951'}@okaxis`);
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr'>('gpay');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvv, setCardCvv] = useState('789');
  const [cardHolder, setCardHolder] = useState(customerName || 'GNB Passenger');

  // Netbanking state
  const [selectedBank, setSelectedBank] = useState('sbi');

  // Processing state
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState('Connecting to Razorpay Secure Gateway...');

  const triggerPaymentFlow = () => {
    setIsProcessing(true);
    setProcessingStage('Authenticating with Razorpay Bank Gateway...');

    setTimeout(() => {
      setProcessingStage('Verifying UPI / Card Authorization Token...');
    }, 900);

    setTimeout(() => {
      setProcessingStage('Payment Approved! Finalizing GNB E-Ticket Reservation...');
    }, 1800);

    setTimeout(() => {
      setIsProcessing(false);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // silent fallback
      }
      const randomTxnId = `pay_GNB_${Math.floor(100000000 + Math.random() * 900000000)}`;
      onPaymentSuccess({
        paymentId: randomTxnId,
        method: activeTab,
      });
    }, 2500);
  };

  const handleFillTestCard = () => {
    setCardNumber('4111 2222 3333 4444');
    setCardExpiry('12/29');
    setCardCvv('982');
    setCardHolder(customerName || 'Khaja Mohammed');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        id="razorpay-modal-container"
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        
        {/* Razorpay Branded Top Bar */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-800 text-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Razorpay Badge */}
              <div className="bg-white px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow-sm">
                <div className="w-2.5 h-2.5 bg-blue-600 rotate-45" />
                <span className="text-xs font-black text-blue-900 tracking-wider">RAZORPAY</span>
              </div>
              <span className="text-xs font-semibold text-blue-100">Secure Checkout</span>
            </div>

            <button
              onClick={onClose}
              disabled={isProcessing}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-blue-200 uppercase font-semibold tracking-wider">Pay to</p>
              <h3 className="text-lg font-bold text-white">GNB Unique Travels</h3>
              <p className="text-[11px] text-blue-200">Ref: {pnr}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-blue-200 uppercase font-semibold">Total Amount</p>
              <p className="text-2xl font-black text-white">₹{amount.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </div>

        {/* Processing State Overlay */}
        {isProcessing ? (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-4 min-h-[350px]">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
            <div>
              <h4 className="text-lg font-bold text-slate-900">Processing Payment...</h4>
              <p className="text-xs text-slate-500 mt-1 font-mono">{processingStage}</p>
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-slate-400">
              <Lock className="w-3.5 h-3.5 text-emerald-600" />
              <span>Please do not refresh or close this window</span>
            </div>
          </div>
        ) : (
          <div>
            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-600">
              <button
                type="button"
                onClick={() => setActiveTab('upi')}
                className={`py-3 flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                  activeTab === 'upi' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'hover:bg-slate-100'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>UPI / QR</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('card')}
                className={`py-3 flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                  activeTab === 'card' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'hover:bg-slate-100'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>Cards</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('netbanking')}
                className={`py-3 flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                  activeTab === 'netbanking' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'hover:bg-slate-100'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>NetBanking</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('wallet')}
                className={`py-3 flex flex-col items-center space-y-1 transition-all cursor-pointer ${
                  activeTab === 'wallet' ? 'bg-white text-blue-600 border-b-2 border-blue-600' : 'hover:bg-slate-100'
                }`}
              >
                <Wallet className="w-4 h-4" />
                <span>Wallets</span>
              </button>
            </div>

            {/* TAB CONTENTS */}
            <div className="p-6">
              
              {/* TAB: UPI / QR */}
              {activeTab === 'upi' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedUpiApp('gpay')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        selectedUpiApp === 'gpay' ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm">🟢</span>
                      <span>Google Pay</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedUpiApp('phonepe')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        selectedUpiApp === 'phonepe' ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm">🟣</span>
                      <span>PhonePe</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedUpiApp('paytm')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        selectedUpiApp === 'paytm' ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm">🔵</span>
                      <span>Paytm UPI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedUpiApp('qr')}
                      className={`p-2.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                        selectedUpiApp === 'qr' ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm">🏁</span>
                      <span>Scan QR</span>
                    </button>
                  </div>

                  {selectedUpiApp === 'qr' ? (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center text-center space-y-2">
                      <div className="w-32 h-32 bg-white p-2 border-2 border-slate-800 rounded-xl shadow-xs flex items-center justify-center">
                        <QrCode className="w-28 h-28 text-slate-900" />
                      </div>
                      <p className="text-xs font-bold text-slate-800">Scan with any UPI App</p>
                      <p className="text-[11px] text-slate-500">Pay ₹{amount} to GNB Unique Travels</p>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Enter UPI ID / VPA
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="e.g. 9441226951@ybl"
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">A payment request will be sent to your UPI app.</p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB: CARDS */}
              {activeTab === 'card' && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-600">Enter Card Details</span>
                    <button
                      type="button"
                      onClick={handleFillTestCard}
                      className="text-[11px] font-bold text-blue-600 hover:text-blue-700 cursor-pointer flex items-center space-x-1"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Fill Sample Card</span>
                    </button>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Card Number"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 font-mono focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Card Holder Name"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* TAB: NETBANKING */}
              {activeTab === 'netbanking' && (
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-slate-600 block">Popular Indian Banks</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'sbi', name: 'SBI' },
                      { id: 'hdfc', name: 'HDFC Bank' },
                      { id: 'icici', name: 'ICICI Bank' },
                      { id: 'axis', name: 'Axis Bank' },
                      { id: 'canara', name: 'Canara Bank' },
                      { id: 'kotak', name: 'Kotak Bank' },
                    ].map((bank) => (
                      <button
                        key={bank.id}
                        type="button"
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          selectedBank === bank.id ? 'border-blue-600 bg-blue-50 text-blue-800' : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {bank.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB: WALLETS */}
              {activeTab === 'wallet' && (
                <div className="space-y-2">
                  {['Paytm Wallet', 'Amazon Pay', 'Mobikwik', 'Freecharge'].map((w, idx) => (
                    <label
                      key={w}
                      className="flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="text-xs font-bold text-slate-800">{w}</span>
                      <input type="radio" name="wallet" defaultChecked={idx === 0} className="accent-blue-600" />
                    </label>
                  ))}
                </div>
              )}

              {/* Pay Button */}
              <div className="mt-6">
                <button
                  type="button"
                  id="razorpay-confirm-pay-btn"
                  onClick={triggerPaymentFlow}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm sm:text-base rounded-2xl shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
                >
                  <span>Pay ₹{amount.toLocaleString('en-IN')} via Razorpay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust & Guarantee */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>RBI Certified Gateway</span>
                </div>
                <span>PCI-DSS Level 1 Compliant</span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
