import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  MapPin,
  CreditCard,
  ShieldCheck,
  Plus,
  Minus,
  Wallet,
  Building2,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { PageTransition } from '../components/PageTransition';
import { formatIDR } from '../utils/format';

type SeatCategory = 'Regular' | 'VIP' | 'VVIP';
type PaymentMethod = 'Credit Card' | 'Debit Card' | 'GoPay' | 'OVO' | 'Dana' | 'Bank Transfer';

interface CategoryOption {
  id: SeatCategory;
  label: string;
  priceMultiplier: number;
  desc: string;
}

const CATEGORIES: CategoryOption[] = [
  {
    id: 'Regular',
    label: 'Regular Seat',
    priceMultiplier: 1,
    desc: 'Standard viewing experience.',
  },
  {
    id: 'VIP',
    label: 'VIP Access',
    priceMultiplier: 1.5,
    desc: 'Premium view with dedicated entrance.',
  },
  {
    id: 'VVIP',
    label: 'VVIP Lounge',
    priceMultiplier: 2.5,
    desc: 'Front row, lounge access & merch.',
  },
];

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

export function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getConcert, bookTicket } = useData();
  const { currentUser } = useAuth();

  const concert = getConcert(id || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [category, setCategory] = useState<CategoryOption>(CATEGORIES[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Credit Card');

  if (!concert) {
    return null;
  }

  const maxSeats = concert.availableSeats;

  const handleIncrement = () => {
    setQuantity(prev => (prev < maxSeats ? prev + 1 : prev));
  };

  const handleDecrement = () => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (isNaN(val) || val < 1) {
      setQuantity(1);
    } else if (val > maxSeats) {
      setQuantity(maxSeats);
    } else {
      setQuantity(val);
    }
  };

  const safeQuantity = quantity || 1;
  const unitPrice = concert.price * category.priceMultiplier;
  const subtotal = unitPrice * safeQuantity;
  const fees = subtotal * 0.05;
  const total = subtotal + fees;

  const handleBooking = async () => {
    if (!currentUser) {
      return;
    }
    try {
      const result = await bookTicket(concert.id, category.id, safeQuantity, paymentMethod);
      if (result.success) {
        navigate(`/payment/${result.ticketId}`);
      }
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  return (
    <PageTransition className="relative min-h-screen bg-neutral-50 pb-32 text-neutral-900 overflow-x-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <motion.button
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors mb-8 bg-white border border-neutral-200 px-4 py-2 rounded-lg w-fit hover:border-neutral-400"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Event
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 xl:col-span-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight mb-2">
                Complete Your Order
              </h1>
              <p className="text-neutral-500 font-medium">Secure your spot in 3 simple steps.</p>
            </motion.div>

            {/* Category Selection */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-neutral-200 pb-3">
                <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-widest">
                  Select Category
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {CATEGORIES.map(cat => {
                  const isSelected = category.id === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setCategory(cat)}
                      className={`relative p-5 rounded-xl text-left transition-all duration-200 border ${
                        isSelected
                          ? 'border-neutral-900 bg-white'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <p
                          className={`font-bold uppercase tracking-widest text-[10px] ${isSelected ? 'text-neutral-900' : 'text-neutral-500'}`}
                        >
                          {cat.label}
                        </p>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-4 h-4 rounded-full flex items-center justify-center text-white bg-neutral-900"
                          >
                            <Check className="w-2.5 h-2.5" />
                          </motion.div>
                        )}
                      </div>
                      <p className="text-2xl font-bold text-neutral-900 mb-1.5">
                        {formatIDR(concert.price * cat.priceMultiplier)}
                      </p>
                      <p className="text-[11px] text-neutral-500 font-medium leading-relaxed">
                        {cat.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.section>

            {/* Quantity Selection */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-neutral-200 pb-3">
                <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-widest">
                  Number of Tickets
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-white border border-neutral-200 rounded-xl p-3 inline-flex items-center gap-4">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                    className={`w-10 h-10 flex items-center justify-center border rounded-lg transition-colors ${
                      quantity <= 1
                        ? 'bg-neutral-50 border-neutral-200 text-neutral-300 cursor-not-allowed'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:text-neutral-900'
                    }`}
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <div className="flex flex-col items-center min-w-[60px]">
                    <input
                      type="number"
                      min="1"
                      max={maxSeats}
                      value={quantity}
                      onChange={handleQuantityChange}
                      className="w-16 text-center text-3xl font-bold text-neutral-900 bg-transparent outline-none focus:ring-0"
                    />
                    <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mt-0.5">
                      Seats
                    </span>
                  </div>

                  <button
                    onClick={handleIncrement}
                    disabled={quantity >= maxSeats}
                    className={`w-10 h-10 flex items-center justify-center border rounded-lg transition-colors ${
                      quantity >= maxSeats
                        ? 'bg-neutral-50 border-neutral-200 text-neutral-300 cursor-not-allowed'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:border-neutral-400 hover:text-neutral-900'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-neutral-100 px-4 py-2.5 rounded-lg border border-neutral-200 flex flex-col">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                    Available
                  </span>
                  <span className="text-sm font-bold text-neutral-900">{maxSeats} Tickets</span>
                </div>
              </div>
            </motion.section>

            {/* Payment Method */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 border-b border-neutral-200 pb-3">
                <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center font-bold text-xs">
                  3
                </div>
                <h2 className="text-xs font-bold text-neutral-900 uppercase tracking-widest">
                  Payment Method
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {PAYMENT_METHODS.map(method => {
                  const isSelected = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`relative flex flex-col items-start p-5 rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'border-neutral-900 bg-white'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-3 w-full">
                          <div
                            className={`p-2.5 rounded-lg ${isSelected ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-500'}`}
                          >
                            <method.icon className="w-5 h-5" />
                          </div>
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              isSelected ? 'border-neutral-900' : 'border-neutral-300'
                            }`}
                          >
                            {isSelected && <div className="w-2 h-2 bg-neutral-900 rounded-full" />}
                          </div>
                        </div>
                        <p
                          className={`font-bold text-sm mb-0.5 ${isSelected ? 'text-neutral-900' : 'text-neutral-700'}`}
                        >
                          {method.label}
                        </p>
                        <p className="text-[10px] text-neutral-500 font-medium">{method.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.section>
          </div>

          {/* Sticky Summary */}
          <div className="lg:col-span-5 xl:col-span-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-24 bg-white rounded-2xl border border-neutral-200 overflow-hidden"
            >
              <div className="relative h-40 w-full">
                <img src={concert.image} alt="Concert" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[9px] font-bold text-white/80 uppercase tracking-widest mb-1">
                    {concert.artist}
                  </p>
                  <h3 className="text-xl font-bold text-white leading-tight truncate">
                    {concert.title}
                  </h3>
                </div>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3 pb-5 border-b border-neutral-200">
                  <MapPin className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium text-neutral-600 leading-relaxed">
                    {concert.venue}, {concert.city}
                  </p>
                </div>
                <div className="flex justify-between items-center text-sm text-neutral-600 font-medium">
                  <span>
                    {category.label}{' '}
                    <span className="font-bold text-neutral-900">× {safeQuantity}</span>
                  </span>
                  <span className="font-bold text-neutral-900">{formatIDR(subtotal)}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-neutral-500 font-medium">
                  <span>Taxes & Fees (5%)</span>
                  <span>{formatIDR(fees)}</span>
                </div>
                <div className="pt-5 border-t border-neutral-200">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">
                      Total Due
                    </span>
                    <span className="text-3xl font-bold text-neutral-900 tracking-tight">
                      {formatIDR(total)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={handleBooking}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-neutral-900 text-white font-bold rounded-xl hover:bg-neutral-800 transition-colors text-sm"
                >
                  <ShieldCheck className="w-5 h-5" /> Confirm & Pay
                </button>
                <p className="text-center text-[9px] text-neutral-400 font-bold mt-4 flex items-center justify-center gap-1.5 uppercase tracking-widest">
                  Secure Enterprise Checkout
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
