import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  MapPin,
  Calendar,
  Ticket,
  AlertCircle,
  Building2,
  Wallet,
  Clock,
  ReceiptText,
  Lock,
  ShieldCheck,
  User,
  ArrowRight,
  ChevronDown,
  Check,
  Loader2,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { PageTransition } from '../components/PageTransition';
import { formatIDR } from '../utils/format';

type PaymentMethod = 'Credit Card' | 'Debit Card' | 'GoPay' | 'OVO' | 'Dana' | 'Bank Transfer';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
}[] = [
  {
    id: 'Credit Card',
    label: 'Credit / Debit Card',
    icon: CreditCard,
    desc: 'Visa, Mastercard, JCB',
  },
  { id: 'Bank Transfer', label: 'Virtual Account', icon: Building2, desc: 'Instant confirmation' },
  { id: 'GoPay', label: 'E-Wallet', icon: Wallet, desc: 'GoPay, OVO, Dana' },
];

function InfoBox({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-100">
      <div className="w-9 h-9 rounded-lg bg-white border border-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
        {icon}
      </div>
      <div className="overflow-hidden">
        <p className="text-[10px] font-medium text-neutral-400 mb-0.5">{label}</p>
        <p className="text-sm font-medium text-neutral-900 truncate">{value}</p>
      </div>
    </div>
  );
}

export function PaymentConfirmPage() {
  const { ticketId } = useParams<{ ticketId: string }>();
  const navigate = useNavigate();
  const { getTicket, getConcert, payTicket, loadingData } = useData();
  const { currentUser } = useAuth();

  const ticket = ticketId ? getTicket(ticketId) : undefined;
  const concert = ticket ? getConcert(ticket.concertId) : undefined;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  // STATE: 24-Hour Timer & Expiration
  const [timeLeft, setTimeLeft] = useState(0);
  const [isExpired, setIsExpired] = useState(false);

  // STATE: Dropdown Payment
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(
    (ticket?.paymentMethod as PaymentMethod) || 'Credit Card'
  );

  // LOGIC: Countdown 24 Hours
  useEffect(() => {
    if (!ticket) {
      return;
    }

    const deadline = new Date(ticket.bookingTimestamp).getTime() + 24 * 60 * 60 * 1000;

    const updateTimer = () => {
      const diff = Math.floor((deadline - Date.now()) / 1000);
      if (diff <= 0) {
        setTimeLeft(0);
        setIsExpired(true);
      } else {
        setTimeLeft(diff);
        setIsExpired(false);
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [ticket]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Loading Screen
  if (loadingData) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4">
        <Loader2 className="w-8 h-8 text-neutral-900 animate-spin mb-4" />
        <h2 className="text-lg font-semibold text-neutral-900">Syncing data...</h2>
        <p className="text-sm text-neutral-500 mt-1">Please wait</p>
      </div>
    );
  }

  // Data Load Failed
  if (!ticket || !concert || !currentUser) {
    return (
      <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center p-4">
        <AlertCircle className="w-10 h-10 text-neutral-400 mb-4" />
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Ticket Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 bg-neutral-900 text-white rounded-lg font-medium hover:bg-neutral-800"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleConfirm = async () => {
    setError('');
    setLoading(true);
    const result = await payTicket(ticket.id);
    setLoading(false);
    if (result.success) {
      setConfirmed(true);
    } else {
      setError(result.message);
    }
  };

  const handlePayLater = () => {
    navigate('/my-tickets');
  };

  const currentMethodDetails =
    PAYMENT_METHODS.find(m => m.id === selectedPayment) || PAYMENT_METHODS[0];

  // SUCCESS STATE
  if (confirmed) {
    return (
      <PageTransition className="relative min-h-screen flex items-center justify-center p-4 bg-neutral-50 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-neutral-100 overflow-hidden"
        >
          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
              className="w-16 h-16 bg-neutral-900 text-white rounded-xl flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 className="w-8 h-8" />
            </motion.div>
            <h1 className="text-2xl font-semibold text-neutral-900 mb-2">Payment Successful</h1>
            <p className="text-neutral-500 text-sm mb-8">Your seats are secured</p>
            <div className="bg-neutral-50 border border-neutral-100 rounded-xl p-5 text-left mb-6">
              <div className="flex items-center gap-2 mb-4 text-neutral-400">
                <ReceiptText className="w-4 h-4" />
                <span className="text-[10px] font-medium uppercase tracking-wide">
                  Transaction Receipt
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between py-1.5 border-b border-neutral-100">
                  <span className="text-xs text-neutral-400">Order ID</span>
                  <span className="text-sm font-medium text-neutral-900">
                    #{ticket.id.toUpperCase()}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-neutral-100">
                  <span className="text-xs text-neutral-400">Concert</span>
                  <span className="text-sm font-medium text-neutral-900 truncate max-w-[160px] text-right">
                    {concert.title}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-xs text-neutral-400">Total Paid</span>
                  <span className="text-sm font-medium text-neutral-900">
                    {formatIDR(ticket.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/my-tickets"
                className="py-3 bg-neutral-100 text-neutral-700 rounded-lg font-medium text-sm text-center hover:bg-neutral-200 transition-all"
              >
                My Tickets
              </Link>
              <Link
                to={`/tickets/${ticket.id}`}
                className="py-3 bg-neutral-900 text-white rounded-lg font-medium text-sm text-center hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
              >
                View Ticket <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </PageTransition>
    );
  }

  // CONFIRMATION PAGE
  return (
    <PageTransition className="relative min-h-screen bg-neutral-50 pb-24 overflow-x-hidden flex flex-col">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_20%,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.02)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Navigation & Timer */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-600 text-sm font-medium hover:border-neutral-300 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Cancel
          </button>
          <div
            className={`flex items-center gap-2 bg-white border ${isExpired ? 'border-neutral-200' : 'border-neutral-200'} px-4 py-2 rounded-lg transition-colors`}
          >
            {isExpired ? (
              <>
                <AlertCircle className="w-4 h-4 text-neutral-400" />
                <span className="text-sm font-medium text-neutral-400">Expired</span>
              </>
            ) : (
              <>
                <Clock
                  className={`w-4 h-4 ${timeLeft < 3600 ? 'text-neutral-900' : 'text-neutral-500'}`}
                />
                <span className="text-sm font-mono font-medium text-neutral-900">
                  {formatTime(timeLeft)}
                </span>
              </>
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-neutral-100 overflow-hidden flex flex-col mb-8"
        >
          <div className="relative h-40 md:h-48 w-full shrink-0">
            <img
              src={concert.image}
              alt={concert.title}
              className={`w-full h-full object-cover ${isExpired ? 'grayscale' : ''}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div className="min-w-0">
                <span
                  className={`px-2.5 py-1 bg-white/90 text-neutral-900 text-[10px] font-medium rounded mb-2 inline-block ${isExpired ? 'bg-neutral-200 text-neutral-500' : ''}`}
                >
                  {isExpired ? 'Booking Expired' : 'Checkout'}
                </span>
                <h1 className="text-xl md:text-2xl font-semibold text-white leading-tight truncate">
                  {concert.title}
                </h1>
              </div>
            </div>
          </div>

          <div className="p-5 md:p-6">
            <h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wide mb-4">
              Order Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <InfoBox
                icon={<Calendar className="w-4 h-4" />}
                label="Date & Time"
                value={`${concert.date} · ${concert.time}`}
              />
              <InfoBox icon={<MapPin className="w-4 h-4" />} label="Venue" value={concert.venue} />
              <InfoBox
                icon={<Ticket className="w-4 h-4" />}
                label="Ticket Details"
                value={`${ticket.quantity}x ${ticket.seatCategory}`}
              />
              <InfoBox
                icon={<User className="w-4 h-4" />}
                label="Billed To"
                value={currentUser.name}
              />
            </div>

            {/* Payment Method Selection */}
            <div
              className={`bg-neutral-50 border border-neutral-100 rounded-xl p-1.5 mb-6 flex flex-col transition-all ${isExpired ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <div
                className="flex items-center justify-between p-3 cursor-pointer rounded-lg hover:bg-neutral-100 transition-colors"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center border border-neutral-200 text-neutral-600">
                    <currentMethodDetails.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium text-neutral-400 mb-0.5">
                      Payment Method
                    </p>
                    <p className="text-sm font-medium text-neutral-900">
                      {currentMethodDetails.label}
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-neutral-200 text-neutral-400">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </div>
              </div>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="p-2 border-t border-neutral-100 mt-1 flex flex-col gap-1">
                      {PAYMENT_METHODS.map(method => (
                        <button
                          key={method.id}
                          onClick={() => {
                            setSelectedPayment(method.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                            selectedPayment === method.id
                              ? 'bg-white border border-neutral-200'
                              : 'hover:bg-neutral-100 border border-transparent'
                          }`}
                        >
                          <div
                            className={`${selectedPayment === method.id ? 'text-neutral-900' : 'text-neutral-500'}`}
                          >
                            <method.icon className="w-4 h-4" />
                          </div>
                          <div className="flex flex-col items-start">
                            <span
                              className={`text-sm font-medium ${selectedPayment === method.id ? 'text-neutral-900' : 'text-neutral-600'}`}
                            >
                              {method.label}
                            </span>
                            <span className="text-[10px] text-neutral-400">{method.desc}</span>
                          </div>
                          {selectedPayment === method.id && (
                            <Check className="w-4 h-4 text-neutral-900 ml-auto" />
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center text-xs text-neutral-500">
                <span>Subtotal</span>
                <span className="text-neutral-900 font-medium">
                  {formatIDR(ticket.totalPrice / 1.05)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-neutral-500">
                <span>Taxes & Fees (5%)</span>
                <span className="text-neutral-900 font-medium">
                  {formatIDR(ticket.totalPrice - ticket.totalPrice / 1.05)}
                </span>
              </div>
              <div className="pt-4 border-t border-neutral-100 flex justify-between items-end">
                <span className="text-xs font-medium text-neutral-400">Total Due</span>
                <span className="text-3xl font-semibold text-neutral-900 tracking-tight">
                  {formatIDR(ticket.totalPrice)}
                </span>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg text-neutral-600 text-xs font-medium flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            <button
              onClick={handleConfirm}
              disabled={loading || isExpired}
              className={`relative w-full py-3.5 text-white rounded-lg font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                isExpired
                  ? 'bg-neutral-300 cursor-not-allowed'
                  : 'bg-neutral-900 hover:bg-neutral-800'
              }`}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-white animate-spin" /> Processing...
                </span>
              ) : isExpired ? (
                <span className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Order Expired
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4" /> Pay {formatIDR(ticket.totalPrice)}
                </span>
              )}
            </button>

            {/* Pay Later Button */}
            {!isExpired && (
              <button
                onClick={handlePayLater}
                disabled={loading}
                className="w-full mt-3 py-3 bg-neutral-50 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 font-medium rounded-lg border border-neutral-200 transition-all"
              >
                Pay Later
              </button>
            )}

            <p className="text-center text-[10px] text-neutral-400 mt-4 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> Secured by ConcertHub
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}
