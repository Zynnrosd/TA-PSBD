import { ReactNode } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Ticket,
  CheckCircle2,
  ChevronRight,
  User,
  Hash,
  CreditCard,
  Music2,
  ShieldCheck,
  QrCode,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { PageTransition } from '../components/PageTransition';
import { formatIDR } from '../utils/format';

export function TicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getTicket, getConcert } = useData();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const ticket = id ? getTicket(id) : undefined;
  const concert = ticket ? getConcert(ticket.concertId) : undefined;

  if (!ticket || !concert) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-neutral-500 font-bold mb-4">Ticket not found.</p>
        <button
          onClick={() => navigate('/my-tickets')}
          className="text-neutral-900 text-sm font-bold hover:underline"
        >
          Back to My Tickets
        </button>
      </div>
    );
  }

  // Guard: only owner can view
  if (ticket.userId !== currentUser?.id) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <p className="text-neutral-500 font-bold mb-4">
          You don&apos;t have access to this ticket.
        </p>
        <button
          onClick={() => navigate('/my-tickets')}
          className="text-neutral-900 text-sm font-bold hover:underline"
        >
          Back to My Tickets
        </button>
      </div>
    );
  }

  const pricePerTicket = ticket.totalPrice / ticket.quantity;

  return (
    <PageTransition className="relative min-h-screen bg-neutral-50 overflow-x-hidden flex flex-col">
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        {/* Breadcrumb Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-neutral-500 uppercase tracking-widest">
            <Link
              to="/my-tickets"
              className="hover:text-neutral-900 transition-colors flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> My Tickets
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-300" />
            <span className="text-neutral-900 truncate">Ticket #{ticket.id.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 text-xs font-bold self-start sm:self-auto">
            <ShieldCheck className="w-4 h-4 text-neutral-900" /> Verified Pass
          </div>
        </motion.div>

        {/* MAIN TICKET CARD */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col relative"
        >
          {/* Concert Image Header */}
          <div className="relative h-48 sm:h-56 w-full shrink-0">
            <img src={concert.image} alt={concert.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Top Badges */}
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <StatusBadge status={ticket.status} size="sm" />
              {ticket.status === 'booked' && (
                <span className="flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur rounded text-[9px] text-white font-bold uppercase tracking-widest">
                  <CheckCircle2 className="w-3 h-3" /> Purchased
                </span>
              )}
            </div>

            {/* Seat Badge */}
            <div className="absolute top-5 right-5">
              <span className="px-3 py-1.5 rounded-lg text-[9px] font-bold uppercase tracking-widest bg-white text-neutral-900 shadow-sm">
                {ticket.seatCategory}
              </span>
            </div>

            <div className="absolute bottom-5 left-6 right-6">
              <h1 className="text-white font-bold text-2xl sm:text-3xl leading-tight tracking-tight mb-1 truncate">
                {concert.title}
              </h1>
              <p className="text-white/80 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] truncate">
                {concert.artist}
              </p>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-neutral-200">
            <div className="flex items-center justify-between gap-6">
              <div className="flex-1">
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">
                  Entry Pass
                </p>
                <p className="text-sm font-bold text-neutral-900">Scan at the venue entrance</p>
                <p className="text-xs text-neutral-500 mt-1">
                  Present this QR code to enter the event
                </p>
              </div>
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-neutral-100 rounded-xl border border-neutral-200 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-16 h-16 sm:w-20 sm:h-20 text-neutral-900" strokeWidth={1} />
              </div>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Seat Category Detail */}
            <div className="flex items-center gap-4 p-4 rounded-xl border border-neutral-200 bg-neutral-50">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white border border-neutral-200">
                <Ticket className="w-5 h-5 text-neutral-700" />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold tracking-tight text-neutral-900">
                  {ticket.seatCategory} Pass
                </p>
                <p className="text-[10px] sm:text-xs text-neutral-500 font-medium truncate">
                  {ticket.seatCategory === 'Regular' &&
                    'Standard seating area with good sightlines'}
                  {ticket.seatCategory === 'VIP' &&
                    'Premium section with enhanced views & lounge access'}
                  {ticket.seatCategory === 'VVIP' &&
                    'Front row experience with exclusive backstage perks'}
                </p>
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {/* Event Info */}
              <div>
                <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
                  Event Details
                </p>
                <div className="space-y-3">
                  <InfoRow icon={<Calendar />} label="Date" value={concert.date} />
                  <InfoRow icon={<Clock />} label="Time" value={concert.time} />
                  <InfoRow icon={<MapPin />} label="Venue" value={concert.venue} />
                  <InfoRow icon={<MapPin />} label="City" value={concert.city} />
                </div>
              </div>

              {/* Booking Info */}
              <div>
                <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-3">
                  Booking Details
                </p>
                <div className="space-y-3">
                  <InfoRow
                    icon={<Hash />}
                    label="Ref No."
                    value={`#${ticket.id.toUpperCase()}`}
                    mono
                  />
                  <InfoRow icon={<User />} label="Booked by" value={currentUser?.name ?? '—'} />
                  <InfoRow
                    icon={<Calendar />}
                    label="Book Date"
                    value={new Date(ticket.bookingTimestamp).toLocaleDateString()}
                  />
                  <InfoRow
                    icon={<Ticket />}
                    label="Quantity"
                    value={`${ticket.quantity} Ticket${ticket.quantity > 1 ? 's' : ''}`}
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-200" />

            {/* Pricing Summary */}
            <div>
              <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-4">
                Payment Summary
              </p>
              <div className="space-y-2.5">
                <div className="flex justify-between text-xs font-medium text-neutral-500">
                  <span>
                    {ticket.seatCategory} × {ticket.quantity}
                  </span>
                  <span className="text-neutral-900">{formatIDR(ticket.totalPrice)}</span>
                </div>
                <div className="flex justify-between text-xs font-medium text-neutral-500">
                  <span>Price per ticket</span>
                  <span className="text-neutral-900">{formatIDR(pricePerTicket)}</span>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-neutral-200 mt-2">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">
                    Total Paid
                  </span>
                  <span className="text-3xl font-bold text-neutral-900 tracking-tight">
                    {formatIDR(ticket.totalPrice)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* TICKET STUB FOOTER */}
          <div className="relative border-t-2 border-dashed border-neutral-200 px-6 sm:px-8 py-5 bg-neutral-50 flex items-center justify-between">
            <div className="absolute -left-3 top-0 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-50 border-r border-b border-neutral-200" />
            <div className="absolute -right-3 top-0 -translate-y-1/2 w-6 h-6 rounded-full bg-neutral-50 border-l border-b border-neutral-200" />

            <div className="flex items-center gap-2.5 text-neutral-500">
              <CreditCard className="w-4 h-4" />
              <span className="text-[9px] font-bold uppercase tracking-widest">
                Paid via {ticket.paymentMethod}
              </span>
            </div>

            {/* Barcode */}
            <div className="flex gap-0.5 opacity-40">
              <div className="w-1 h-6 bg-neutral-900"></div>
              <div className="w-0.5 h-6 bg-neutral-900"></div>
              <div className="w-1.5 h-6 bg-neutral-900"></div>
              <div className="w-1 h-6 bg-neutral-900"></div>
              <div className="w-0.5 h-6 bg-neutral-900"></div>
              <div className="w-2 h-6 bg-neutral-900"></div>
              <div className="w-1 h-6 bg-neutral-900"></div>
              <div className="w-1.5 h-6 bg-neutral-900"></div>
              <div className="w-0.5 h-6 bg-neutral-900"></div>
              <div className="w-1 h-6 bg-neutral-900"></div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-3 mt-6"
        >
          <Link
            to="/my-tickets"
            className="flex-1 py-3.5 text-center text-neutral-700 rounded-xl border border-neutral-200 bg-white hover:border-neutral-400 hover:text-neutral-900 text-sm font-bold transition-colors"
          >
            Back to Tickets
          </Link>
          {concert.status === 'active' && (
            <Link
              to={`/concerts/${concert.id}`}
              className="flex-1 py-3.5 text-center text-white rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors text-sm font-bold flex items-center justify-center gap-2"
            >
              View Concert Page <Music2 className="w-4 h-4" />
            </Link>
          )}
        </motion.div>
      </div>
    </PageTransition>
  );
}

// Info Row Component
function InfoRow({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-neutral-400 bg-neutral-100 rounded">
        <div className="scale-75">{icon}</div>
      </div>
      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-[8px] text-neutral-500 font-bold uppercase tracking-widest">
          {label}
        </span>
        <span
          className={`text-xs text-neutral-900 font-bold truncate ${mono ? 'font-mono tracking-widest' : ''}`}
        >
          {value}
        </span>
      </div>
    </div>
  );
}
