import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingCart,
  Clock,
  Ticket,
  Calendar,
  MapPin,
  CreditCard,
  Music2,
  AlertTriangle,
  ArrowRight,
  Trash2,
  X,
} from 'lucide-react';
import { useData, Ticket as TicketType, Concert } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { PageTransition } from '../components/PageTransition';
import { formatIDR } from '../utils/format';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '../components/ui/pagination';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

const ITEMS_PER_PAGE = 6;

function useCountdown(bookingTimestamp: string) {
  const deadline = new Date(bookingTimestamp).getTime() + 24 * 60 * 60 * 1000;

  const getRemaining = () => {
    const diff = deadline - Date.now();
    if (diff <= 0) {
      return { hours: 0, minutes: 0, seconds: 0, expired: true, total: 0 };
    }
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return { hours, minutes, seconds, expired: false, total: diff };
  };

  const [remaining, setRemaining] = useState(() => getRemaining());

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = deadline - Date.now();
      if (diff <= 0) {
        setRemaining({ hours: 0, minutes: 0, seconds: 0, expired: true, total: 0 });
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setRemaining({ hours, minutes, seconds, expired: false, total: diff });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline, bookingTimestamp]);

  return remaining;
}

// Confirmation Dialog Component
function CancelConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  concertTitle,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  concertTitle: string;
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop - fixed to cover entire viewport */}
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

        {/* Modal Container */}
        <div className="fixed inset-0 flex items-center justify-center p-4 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl pointer-events-auto relative"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">Cancel Booking</h3>
            </div>

            <p className="text-zinc-600 mb-6">
              Are you sure you want to cancel your booking for{' '}
              <span className="font-medium text-zinc-900">{concertTitle}</span>? This action cannot
              be undone and your seats will be released.
            </p>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 border border-zinc-300 rounded-full text-sm font-medium text-zinc-700 hover:bg-[#FAFAFA] transition-colors"
              >
                Keep Booking
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 px-4 py-2.5 bg-red-600 rounded-full text-sm font-medium text-white hover:bg-red-700 transition-colors"
              >
                Cancel Booking
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function CartItem({
  ticket,
  concert,
  onCancelClick,
}: {
  ticket: TicketType;
  concert: Concert;
  onCancelClick: () => void;
}) {
  const navigate = useNavigate();
  const countdown = useCountdown(ticket.bookingTimestamp);
  const urgency = countdown.total > 0 && countdown.total < 2 * 60 * 60 * 1000;

  return (
    <motion.div
      layout
      variants={itemVariants}
      className={`group relative rounded-2xl overflow-hidden transition-all duration-300 ${
        countdown.expired
          ? 'bg-[#FAFAFA] border border-zinc-200 opacity-60'
          : urgency
            ? 'bg-white border border-zinc-200 shadow-sm hover:border-zinc-400'
            : 'bg-white border border-zinc-200 hover:border-zinc-400'
      }`}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Thumbnail */}
        <div className="w-full sm:w-40 h-40 flex-shrink-0 relative overflow-hidden bg-zinc-100 m-4 rounded-xl">
          <img
            src={concert.image}
            alt={concert.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-4 sm:p-6 sm:pl-2 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="min-w-0">
              <h3 className="text-zinc-900 font-medium text-lg truncate mb-1">{concert.title}</h3>
              <p className="text-zinc-500 text-sm truncate">{concert.artist}</p>
            </div>

            {/* Seat Category Badge */}
            <span
              className={`text-[10px] font-medium px-2.5 py-1.5 rounded-lg border ${
                ticket.seatCategory === 'VVIP'
                  ? 'bg-zinc-100 text-zinc-900 border-zinc-200'
                  : ticket.seatCategory === 'VIP'
                    ? 'bg-[#FAFAFA] text-zinc-700 border-zinc-200'
                    : 'bg-[#FAFAFA] text-zinc-600 border-zinc-200'
              }`}
            >
              {ticket.seatCategory}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600 mb-5">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-zinc-400" />
              {concert.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-zinc-400" />
              {concert.city}
            </span>
            <span className="flex items-center gap-1.5">
              <Ticket className="w-4 h-4 text-zinc-400" />
              {ticket.quantity} Ticket{ticket.quantity > 1 ? 's' : ''}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mt-auto">
            {/* Countdown Badge */}
            {countdown.expired ? (
              <span className="flex items-center gap-1.5 text-sm text-zinc-400 font-medium">
                <Trash2 className="w-4 h-4" /> Booking expired
              </span>
            ) : (
              <div>
                <p className="text-[10px] font-medium text-zinc-400 mb-1.5 uppercase tracking-wider">
                  Time Remaining
                </p>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium tabular-nums border ${
                    urgency
                      ? 'bg-white text-red-600 border-red-200'
                      : 'bg-white text-zinc-700 border-zinc-200'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  {String(countdown.hours).padStart(2, '0')}:
                  {String(countdown.minutes).padStart(2, '0')}:
                  {String(countdown.seconds).padStart(2, '0')}
                </div>
              </div>
            )}

            {/* Price & Action */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-left sm:text-right">
                <p className="text-[10px] font-medium text-zinc-400 mb-0.5 uppercase tracking-wider">
                  Total
                </p>
                <p className="text-zinc-900 font-light text-2xl tracking-tight">
                  {formatIDR(ticket.totalPrice)}
                </p>
              </div>
              {!countdown.expired && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={onCancelClick}
                    className="flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-300 text-zinc-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
                    title="Cancel booking"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => navigate(`/payment/${ticket.id}`)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800 transition-all"
                  >
                    <CreditCard className="w-4 h-4" /> Pay
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip - Order Info */}
      <div
        className={`px-5 py-2.5 text-[10px] font-medium flex items-center justify-between border-t ${
          countdown.expired
            ? 'bg-zinc-100 border-zinc-200 text-zinc-400'
            : urgency
              ? 'bg-red-50 border-red-100 text-red-600'
              : 'bg-[#FAFAFA] border-zinc-100 text-zinc-400'
        }`}
      >
        <span className="uppercase tracking-widest">Order #{ticket.id.toUpperCase()}</span>
        <span className="flex items-center gap-1.5">
          {countdown.expired ? (
            <>
              <Trash2 className="w-3 h-3" /> Expired
            </>
          ) : urgency ? (
            <>
              <AlertTriangle className="w-3 h-3" /> Expiring soon
            </>
          ) : (
            'Pending Payment'
          )}
        </span>
      </div>
    </motion.div>
  );
}

export function CartPage() {
  const { getPendingTickets, getConcert, cancelBooking } = useData();
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [ticketToCancel, setTicketToCancel] = useState<{ id: string; title: string } | null>(null);

  const pendingTickets = currentUser ? getPendingTickets(currentUser.id) : [];
  const cartItems = pendingTickets
    .map(t => ({ ticket: t, concert: getConcert(t.concertId) }))
    .filter(x => x.concert !== undefined);

  const total = cartItems.reduce((sum, { ticket }) => sum + ticket.totalPrice, 0);

  // Pagination logic
  const totalPages = Math.ceil(cartItems.length / ITEMS_PER_PAGE);
  const paginatedItems = cartItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  const handleCancel = async () => {
    if (!ticketToCancel) {
      return;
    }

    const result = await cancelBooking(ticketToCancel.id);
    if (!result.success) {
      console.error(result.message || 'Failed to cancel booking');
    }
    setTicketToCancel(null);
  };

  return (
    <PageTransition className="relative min-h-screen bg-[#FAFAFA] selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <h1 className="text-zinc-900 text-4xl md:text-5xl font-medium tracking-tight mb-2">
              Your Cart
              {cartItems.length > 0 && (
                <span className="ml-3 text-lg font-medium text-zinc-400 align-top">
                  ({cartItems.length})
                </span>
              )}
            </h1>
            <p className="text-zinc-500 text-base font-normal">
              Complete payment within 24 hours to secure your tickets
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-300 rounded-full text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 text-sm font-medium transition-all duration-300 group"
          >
            <Music2 className="w-4 h-4" />
            Browse More
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.header>

        <div className="flex-1">
          {cartItems.length === 0 ? (
            <EmptyState />
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-5"
            >
              {/* Results Count */}
              <div className="text-sm text-zinc-500">
                Showing {paginatedItems.length} of {cartItems.length} items
              </div>

              <AnimatePresence>
                {paginatedItems.map(
                  ({ ticket, concert }) =>
                    concert && (
                      <CartItem
                        key={ticket.id}
                        ticket={ticket}
                        concert={concert}
                        onCancelClick={() =>
                          setTicketToCancel({ id: ticket.id, title: concert.title })
                        }
                      />
                    )
                )}
              </AnimatePresence>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="pt-6 flex justify-center"
                >
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                          className={
                            currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'
                          }
                        />
                      </PaginationItem>

                      {getPageNumbers().map((page, index) => (
                        <PaginationItem key={index}>
                          {page === '...' ? (
                            <PaginationEllipsis />
                          ) : (
                            <PaginationLink
                              onClick={() => setCurrentPage(page as number)}
                              isActive={currentPage === page}
                              className="cursor-pointer"
                            >
                              {page}
                            </PaginationLink>
                          )}
                        </PaginationItem>
                      ))}

                      <PaginationItem>
                        <PaginationNext
                          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                          className={
                            currentPage === totalPages
                              ? 'pointer-events-none opacity-50'
                              : 'cursor-pointer'
                          }
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </motion.div>
              )}

              {/* Total Section */}
              <motion.div
                variants={itemVariants}
                className="bg-zinc-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mt-8"
              >
                <div className="text-center sm:text-left">
                  <p className="text-xs text-zinc-400 font-medium mb-1 uppercase tracking-widest">
                    Total Amount Due
                  </p>
                  <p className="text-4xl sm:text-5xl font-light text-white tracking-tight">
                    {formatIDR(total)}
                  </p>
                </div>

                <div className="text-center sm:text-right">
                  <p className="text-xs text-zinc-400 mb-3">
                    {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} pending payment
                  </p>
                  <Link
                    to="/my-tickets"
                    className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-sm text-zinc-300 hover:text-white transition-colors"
                  >
                    View paid tickets <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal - Rendered at root level for full viewport coverage */}
      <CancelConfirmDialog
        isOpen={!!ticketToCancel}
        onClose={() => setTicketToCancel(null)}
        onConfirm={handleCancel}
        concertTitle={ticketToCancel?.title || ''}
      />
    </PageTransition>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center py-20 px-6"
    >
      {/* Clean geometric illustration */}
      <div className="relative mb-8">
        <div className="w-24 h-24 border-2 border-zinc-200 rotate-45 flex items-center justify-center rounded-lg">
          <div className="w-16 h-16 border border-zinc-300 rotate-0 rounded-md" />
        </div>
        <ShoppingCart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-zinc-400" />
      </div>

      <h2 className="text-zinc-900 text-2xl font-light tracking-tight mb-2">Your cart is empty</h2>
      <p className="text-zinc-500 text-sm font-normal mb-8 max-w-sm text-center">
        Browse concerts and book tickets to get started on your live music journey.
      </p>

      <Link
        to="/explore"
        className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-700 transition-colors duration-300 group"
      >
        <Music2 className="w-4 h-4" />
        Discover Concerts
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  );
}
