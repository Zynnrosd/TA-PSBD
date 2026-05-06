import React from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  Calendar,
  MapPin,
  Clock,
  ArrowLeft,
  Star,
  Heart,
  Share2,
  Info,
  Ticket,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useFavorites } from '../context/FavoritesContext';
import { PageTransition } from '../components/PageTransition';
import { formatIDR } from '../utils/format';

export function ConcertDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getConcert } = useData();
  const { favorites, toggleFavorite } = useFavorites();

  const concert = getConcert(id || '');

  if (!concert) {
    return null;
  }

  const isFavorite = favorites.includes(concert.id);
  const soldOut = concert.availableSeats === 0;

  return (
    <PageTransition className="relative min-h-screen bg-neutral-50 overflow-x-hidden flex flex-col">
      <div className="relative z-10 flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-32">
        {/* Top Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-8"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-600 text-sm font-medium hover:border-neutral-400 hover:text-neutral-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-500 hover:border-neutral-400 hover:text-neutral-900 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleFavorite(concert.id)}
              className="w-10 h-10 rounded-lg bg-white border border-neutral-200 flex items-center justify-center text-neutral-500 hover:border-neutral-400 transition-colors"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${isFavorite ? 'fill-neutral-900 text-neutral-900' : 'hover:text-neutral-900'}`}
              />
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT COLUMN: HERO IMAGE & DETAILS */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8">
            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-neutral-200"
            >
              <img src={concert.image} alt={concert.title} className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-white text-neutral-900 text-[10px] font-bold uppercase tracking-widest rounded">
                    {concert.genre}
                  </span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest rounded flex items-center gap-1.5">
                    <Star className="w-3 h-3" /> Top Rated
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-2">
                  {concert.title}
                </h1>
                <p className="text-lg md:text-2xl font-medium text-white/80">{concert.artist}</p>
              </div>
            </motion.div>

            {/* Event Info Grid */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              <InfoCard icon={<Calendar />} label="Date" value={concert.date} />
              <InfoCard icon={<Clock />} label="Time" value={concert.time} />
              <InfoCard
                icon={<MapPin />}
                label="Venue"
                value={`${concert.venue}, ${concert.city}`}
              />
            </motion.div>

            {/* Description Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-neutral-200 p-6 md:p-8 rounded-2xl"
            >
              <h2 className="text-xl font-bold text-neutral-900 mb-4 tracking-tight">
                About the Event
              </h2>
              <p className="text-neutral-600 leading-relaxed">
                {concert.description
                  ? concert.description
                  : `Experience the magic of ${concert.artist} live in ${concert.city}. This highly anticipated event will feature all their greatest hits along with spectacular visual production. Secure your spot now and witness history in the making.`}
              </p>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: STICKY BOOKING CARD */}
          <div className="lg:col-span-5 xl:col-span-4 relative">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-24 bg-white p-6 md:p-8 rounded-2xl border border-neutral-200"
            >
              <div className="flex justify-between items-start mb-8">
                <div className="w-12 h-12 bg-neutral-900 text-white rounded-xl flex items-center justify-center">
                  <Ticket className="w-6 h-6" />
                </div>
                <div
                  className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest border ${
                    soldOut
                      ? 'bg-neutral-100 text-neutral-500 border-neutral-200'
                      : 'bg-neutral-900 text-white border-neutral-900'
                  }`}
                >
                  {soldOut ? 'Sold Out' : 'Available'}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-[11px] font-bold text-neutral-500 uppercase tracking-widest mb-1">
                  Starting From
                </h3>
                <p className="text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight">
                  {formatIDR(concert.price)}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between bg-neutral-50 p-4 rounded-xl border border-neutral-200">
                  <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
                    Remaining Seats
                  </span>
                  <span
                    className={`text-lg font-bold ${soldOut ? 'text-neutral-500' : 'text-neutral-900'}`}
                  >
                    {soldOut ? '0' : concert.availableSeats}
                  </span>
                </div>
              </div>

              {soldOut ? (
                <button
                  disabled
                  className="w-full py-4 bg-neutral-100 text-neutral-400 text-sm font-bold rounded-xl cursor-not-allowed border border-neutral-200"
                >
                  Tickets Unavailable
                </button>
              ) : (
                <Link
                  to={`/booking/${concert.id}`}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-neutral-900 text-white text-sm font-bold rounded-xl hover:bg-neutral-800 transition-colors group"
                >
                  Book Tickets{' '}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}

              <div className="mt-6 pt-6 border-t border-neutral-200 flex flex-col items-center gap-3">
                <p className="text-center text-[10px] text-neutral-500 font-bold flex items-center justify-center gap-1.5 uppercase tracking-widest">
                  <ShieldCheck className="w-3.5 h-3.5" /> 100% Buyer Guarantee
                </p>
                <p className="text-center text-[10px] text-neutral-500 font-bold flex items-center justify-center gap-1.5 uppercase tracking-widest">
                  <Info className="w-3.5 h-3.5" /> Instant Digital Delivery
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-5 rounded-xl bg-white border border-neutral-200 flex flex-col gap-3 hover:border-neutral-300 transition-colors">
      <div className="w-10 h-10 rounded-lg bg-neutral-100 border border-neutral-200 text-neutral-700 flex items-center justify-center">
        <div className="scale-90">{icon}</div>
      </div>
      <div>
        <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-0.5">
          {label}
        </p>
        <p className="text-sm font-semibold text-neutral-900 truncate">{value}</p>
      </div>
    </div>
  );
}
