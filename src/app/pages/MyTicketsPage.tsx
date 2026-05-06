import { ReactNode, useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import {
  Ticket,
  Calendar,
  MapPin,
  Music2,
  ArrowRight,
  DollarSign,
  Users,
  Eye,
  TicketIcon,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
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

const SEAT_COLORS: Record<string, { bg: string; text: string }> = {
  Regular: { bg: 'bg-zinc-100', text: 'text-zinc-600' },
  VIP: { bg: 'bg-zinc-200', text: 'text-zinc-800' },
  VVIP: { bg: 'bg-zinc-900', text: 'text-white' },
};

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

const statsVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 12,
    },
  },
};

const ITEMS_PER_PAGE = 6;

export function MyTicketsPage() {
  const { getUserTickets, getConcert } = useData();
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);

  const tickets = currentUser ? getUserTickets(currentUser.id) : [];
  const ticketsWithConcerts = tickets
    .map(t => ({ ticket: t, concert: getConcert(t.concertId) }))
    .filter(x => x.concert !== undefined);

  const totalSpent = tickets.reduce((sum, t) => sum + t.totalPrice, 0);
  const totalTickets = tickets.reduce((sum, t) => sum + t.quantity, 0);

  const stats = [
    { label: 'Total Bookings', value: tickets.length, icon: Ticket },
    { label: 'Seats Secured', value: totalTickets, icon: Users },
    { label: 'Total Spent', value: formatIDR(totalSpent), icon: DollarSign },
  ];

  // Pagination logic
  const totalPages = Math.ceil(ticketsWithConcerts.length / ITEMS_PER_PAGE);
  const paginatedTickets = ticketsWithConcerts
    .filter(
      (item): item is { ticket: typeof item.ticket; concert: NonNullable<typeof item.concert> } =>
        item.concert !== undefined
    )
    .slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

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
              My Tickets
              {tickets.length > 0 && (
                <span className="ml-3 text-lg font-medium text-zinc-400 align-top">
                  ({tickets.length})
                </span>
              )}
            </h1>
            <p className="text-zinc-500 text-base font-normal">
              Your complete live event collection
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-zinc-300 rounded-full text-zinc-700 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 text-sm font-medium transition-all duration-300 group"
          >
            <Music2 className="w-4 h-4" />
            Browse Events
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </motion.header>

        {/* Stats Row */}
        {tickets.length > 0 && (
          <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12"
          >
            {stats.map(({ label, value, icon: Icon }, i) => (
              <motion.div
                key={label}
                variants={statsVariants}
                custom={i}
                className="bg-white border border-zinc-200 rounded-2xl p-6 hover:border-zinc-400 transition-colors duration-300"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-zinc-400 text-xs font-medium uppercase tracking-widest mb-3">
                      {label}
                    </p>
                    <p className="text-zinc-900 text-3xl font-light tracking-tight">{value}</p>
                  </div>
                  <div className="w-10 h-10 border border-zinc-200 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-zinc-400" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.section>
        )}

        {/* Tickets List */}
        <div className="flex-1">
          {ticketsWithConcerts.length === 0 ? (
            <EmptyState />
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6 text-sm text-zinc-500">
                Showing {paginatedTickets.length} of {ticketsWithConcerts.length} tickets
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="grid gap-6"
              >
                {paginatedTickets.map(({ ticket, concert }) => {
                  const seatStyle = SEAT_COLORS[ticket.seatCategory] ?? SEAT_COLORS.Regular;
                  return (
                    <TicketCard
                      key={ticket.id}
                      ticket={ticket}
                      concert={concert}
                      seatStyle={seatStyle}
                    />
                  );
                })}
              </motion.div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-12 flex justify-center"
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
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

function TicketCard({
  ticket,
  concert,
  seatStyle,
}: {
  ticket: {
    id: string;
    status: string;
    seatCategory: string;
    quantity: number;
    totalPrice: number;
  };
  concert: {
    id: string;
    title: string;
    artist: string;
    date: string;
    venue: string;
    city: string;
    image: string;
  };
  seatStyle: { bg: string; text: string };
}) {
  return (
    <motion.div variants={itemVariants}>
      <Link
        to={`/tickets/${ticket.id}`}
        className="group block bg-white border border-zinc-200 rounded-2xl hover:border-zinc-400 transition-all duration-300 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="w-full md:w-64 h-48 md:h-auto flex-shrink-0 relative overflow-hidden bg-zinc-100">
            <img
              src={concert.image}
              alt={concert.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content Section */}
          <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              {/* Main Info */}
              <div className="flex-1 min-w-0">
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <StatusBadge status={ticket.status} />
                  <span
                    className={`text-[10px] font-medium px-2.5 py-1 uppercase tracking-wider ${seatStyle.bg} ${seatStyle.text}`}
                  >
                    {ticket.seatCategory}
                  </span>
                </div>

                {/* Title & Artist */}
                <h3 className="text-zinc-900 text-xl md:text-2xl font-medium tracking-tight mb-1">
                  {concert.title}
                </h3>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-wider mb-4">
                  {concert.artist}
                </p>

                {/* Details */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600">
                  <InfoItem icon={<Calendar className="w-4 h-4" />} text={concert.date} />
                  <InfoItem
                    icon={<MapPin className="w-4 h-4" />}
                    text={`${concert.venue}, ${concert.city}`}
                  />
                  <InfoItem
                    icon={<TicketIcon className="w-4 h-4" />}
                    text={`${ticket.quantity} Ticket${ticket.quantity > 1 ? 's' : ''}`}
                  />
                </div>
              </div>

              {/* Price & Action */}
              <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-4 md:gap-3 md:min-w-[120px]">
                <div className="text-right">
                  <p className="text-zinc-400 text-xs font-medium uppercase tracking-widest mb-1">
                    Total
                  </p>
                  <p className="text-zinc-900 text-2xl md:text-3xl font-light tracking-tight">
                    {formatIDR(ticket.totalPrice)}
                  </p>
                </div>

                <button className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white text-xs font-medium uppercase tracking-wider hover:bg-zinc-700 transition-colors duration-300 rounded-2xl group/btn">
                  <Eye className="w-3.5 h-3.5" />
                  View
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {/* Footer - Ticket ID */}
            <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
              <span className="text-zinc-400 text-[10px] font-medium uppercase tracking-[0.2em]">
                Order #{ticket.id.slice(0, 8).toUpperCase()}
              </span>
              <span className="text-zinc-500 text-xs font-medium">
                {formatIDR(ticket.totalPrice / ticket.quantity)} per ticket
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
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
        <div className="w-24 h-24 border-2 border-zinc-200 rotate-45 flex items-center justify-center">
          <div className="w-16 h-16 border border-zinc-300 rotate-0" />
        </div>
        <Ticket className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-zinc-400" />
      </div>

      <h2 className="text-zinc-900 text-2xl font-light tracking-tight mb-2">No tickets yet</h2>
      <p className="text-zinc-500 text-sm font-normal mb-8 max-w-sm text-center">
        Your concert journey is waiting to begin. Discover upcoming events and secure your spot.
      </p>

      <Link
        to="/explore"
        className="inline-flex items-center gap-3 px-6 py-3 bg-zinc-900 text-white text-sm font-medium rounded-full hover:bg-zinc-700 transition-colors duration-300 group"
      >
        <Music2 className="w-4 h-4" />
        Browse Concerts
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </motion.div>
  );
}

function InfoItem({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 text-zinc-500">
      <span className="text-zinc-400">{icon}</span>
      <span className="font-medium">{text}</span>
    </div>
  );
}
