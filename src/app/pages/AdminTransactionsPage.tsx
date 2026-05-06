import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Filter,
  Download,
  ArrowUpRight,
  DollarSign,
  CreditCard,
  CheckCircle2,
  History,
  Loader2,
} from 'lucide-react';
import { useData } from '../context/DataContext';
import type { Concert } from '../context/DataContext';
import { StatusBadge } from '../components/StatusBadge';
import { motion } from 'motion/react';
import { formatIDR } from '../utils/format';

export function AdminTransactionsPage() {
  const { tickets, concerts, users, loadingData, loadingUsers, fetchUsers } = useData();
  const [filterConcert, setFilterConcert] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [receiptTicketId, setReceiptTicketId] = useState<string | null>(null);

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // LOGIKA FILTER & SEARCH
  const filteredTickets = useMemo(() => {
    return tickets.filter(t => {
      const matchConcert = filterConcert === 'all' || t.concertId === filterConcert;
      const matchSearch = t.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchConcert && matchSearch;
    });
  }, [tickets, filterConcert, searchQuery]);

  // LOGIKA STATISTIK
  const stats = useMemo(() => {
    const totalRev = filteredTickets.reduce((acc, curr) => acc + curr.totalPrice, 0);
    const successful = filteredTickets.filter(t => t.status === 'booked').length;
    return { totalRev, successful, total: filteredTickets.length };
  }, [filteredTickets]);

  // Helper to get user by ID
  const getUserById = (userId: string) => users.find(u => u.id === userId);

  // FUNGSI EXPORT CSV
  const handleExportCSV = () => {
    if (filteredTickets.length === 0) {
      console.error('No data to export!');
      return;
    }
    const headers = ['Order ID', 'User Name', 'User Email', 'Concert ID', 'Amount', 'Status'];
    const csvRows = filteredTickets.map(t => {
      const user = getUserById(t.userId);
      return [
        `#${t.id}`,
        user?.name || 'Unknown',
        user?.email || '',
        t.concertId,
        t.totalPrice.toFixed(2),
        t.status,
      ].join(',');
    });
    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Transactions_${new Date().getTime()}.csv`);
    link.click();
  };

  // Loading state
  if (loadingData || loadingUsers) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
          <p className="text-sm text-neutral-500">Loading transactions...</p>
        </div>
      </div>
    );
  }

  const receiptTicket = receiptTicketId
    ? tickets.find(ticket => ticket.id === receiptTicketId)
    : undefined;
  const receiptConcert = receiptTicket
    ? concerts.find((concert: Concert) => concert.id === receiptTicket.concertId)
    : undefined;
  const receiptUser = receiptTicket ? getUserById(receiptTicket.userId) : undefined;

  return (
    <div className="space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium text-neutral-900 tracking-tight mb-1">
            Transactions
          </h1>
          <p className="text-neutral-500 text-sm mb-3 max-w-lg">
            Monitor financial health, track ticket sales across all events, and manage order
            fulfillment.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge count={stats.total} label="TOTAL ORDERS" />
            <Badge count={stats.successful} label="BOOKED" />
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleExportCSV}
          className="flex items-center justify-center gap-2 px-5 py-2.5 text-white bg-neutral-900 hover:bg-neutral-800 transition-colors font-medium text-sm rounded-lg"
        >
          <Download className="w-4 h-4" /> Export CSV
        </motion.button>
      </div>

      {/* TOP STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatMiniCard
          title="Revenue"
          value={formatIDR(stats.totalRev)}
          icon={<DollarSign className="w-5 h-5" />}
        />
        <StatMiniCard
          title="Sales Volume"
          value={stats.total}
          icon={<CreditCard className="w-5 h-5" />}
        />
        <StatMiniCard
          title="Success Rate"
          value={`${((stats.successful / stats.total) * 100 || 0).toFixed(1)}%`}
          icon={<CheckCircle2 className="w-5 h-5" />}
        />
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white border border-neutral-200 rounded-lg p-3 flex flex-col md:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by Order ID..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border-none text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-300 transition-all rounded-lg"
          />
        </div>

        <div className="relative w-full md:w-auto">
          <select
            value={filterConcert}
            onChange={e => setFilterConcert(e.target.value)}
            className="w-full appearance-none pl-4 pr-10 py-2.5 bg-neutral-50 border-none text-sm font-medium text-neutral-700 focus:ring-1 focus:ring-neutral-300 outline-none cursor-pointer rounded-lg"
          >
            <option value="all">ALL CONCERTS</option>
            {concerts.map(c => (
              <option key={c.id} value={c.id}>
                {c.title.toUpperCase()}
              </option>
            ))}
          </select>
          <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Order Details
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Event Name
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider text-right">
                  Receipt
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {filteredTickets.map((ticket, i) => {
                const concert = concerts.find((c: Concert) => c.id === ticket.concertId);
                const user = getUserById(ticket.userId);

                return (
                  <motion.tr
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    key={ticket.id}
                    className="hover:bg-neutral-50/50 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium text-neutral-900 bg-neutral-100 px-2.5 py-1 border border-neutral-200 rounded">
                        #{ticket.id.toUpperCase().slice(0, 8)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-neutral-900 font-medium">
                        {user?.name || 'Unknown User'}
                      </p>
                      <p className="text-xs text-neutral-500">{user?.email || ''}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-neutral-700 truncate max-w-[180px]">
                        {concert?.title || 'Unknown Event'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-neutral-900">
                        {formatIDR(ticket.totalPrice)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={ticket.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setReceiptTicketId(ticket.id)}
                        className="p-2 bg-neutral-50 text-neutral-400 border border-neutral-100 hover:bg-neutral-900 hover:text-white transition-all duration-200 rounded-lg"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>

          {filteredTickets.length === 0 && (
            <div className="py-16 text-center">
              <History className="w-10 h-10 text-neutral-200 mx-auto mb-3" />
              <p className="text-sm text-neutral-400">
                No transactions found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>

      {receiptTicket && receiptConcert && receiptUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-sm"
          onClick={e => e.target === e.currentTarget && setReceiptTicketId(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="w-full max-w-2xl bg-white border border-neutral-200 rounded-lg shadow-xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-neutral-50">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-neutral-400">Receipt</p>
                <h2 className="text-base font-medium text-neutral-900">
                  Order #{receiptTicket.id.toUpperCase().slice(0, 8)}
                </h2>
              </div>
              <button
                onClick={() => setReceiptTicketId(null)}
                className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-white border border-transparent rounded-lg"
              >
                <span className="text-lg">×</span>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ReceiptBlock label="Customer">
                  <p className="text-sm font-medium text-neutral-900">{receiptUser.name}</p>
                  <p className="text-xs text-neutral-500">{receiptUser.email}</p>
                </ReceiptBlock>
                <ReceiptBlock label="Order Info">
                  <p className="text-sm font-medium text-neutral-900">{receiptTicket.id}</p>
                  <p className="text-xs text-neutral-500">
                    {new Date(receiptTicket.bookingTimestamp).toLocaleString('id-ID')}
                  </p>
                </ReceiptBlock>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ReceiptBlock label="Event">
                  <p className="text-sm font-medium text-neutral-900">{receiptConcert.title}</p>
                  <p className="text-xs text-neutral-500">
                    {receiptConcert.venue}, {receiptConcert.city}
                  </p>
                </ReceiptBlock>
                <ReceiptBlock label="Schedule">
                  <p className="text-sm font-medium text-neutral-900">
                    {receiptConcert.date} · {receiptConcert.time}
                  </p>
                  <p className="text-xs text-neutral-500">{receiptConcert.genre}</p>
                </ReceiptBlock>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ReceiptBlock label="Ticket Details">
                  <div className="flex items-center gap-2 text-sm text-neutral-900">
                    <span className="font-medium">{receiptTicket.seatCategory}</span>
                    <span className="text-xs text-neutral-400">x</span>
                    <span className="font-medium">{receiptTicket.quantity}</span>
                  </div>
                  <p className="text-xs text-neutral-500">
                    Payment: {receiptTicket.paymentMethod || 'Manual'}
                  </p>
                </ReceiptBlock>
                <ReceiptBlock label="Status">
                  <StatusBadge status={receiptTicket.status} />
                  <p className="text-xs text-neutral-500 mt-2">Tracking in real-time</p>
                </ReceiptBlock>
              </div>

              <div className="border-t border-neutral-100 pt-4">
                <div className="flex items-center justify-between text-sm text-neutral-600">
                  <span>Subtotal</span>
                  <span>{formatIDR(receiptTicket.totalPrice)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-neutral-600 mt-2">
                  <span>Service Fee</span>
                  <span>{formatIDR(0)}</span>
                </div>
                <div className="flex items-center justify-between text-base font-medium text-neutral-900 mt-4">
                  <span>Total Paid</span>
                  <span>{formatIDR(receiptTicket.totalPrice)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// COMPONENTS
function Badge({ count, label }: { count: number; label: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1 border border-neutral-200 text-neutral-600 rounded-lg">
      <span className="text-xs font-medium">{count}</span>
      <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">{label}</span>
    </div>
  );
}

function StatMiniCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white p-5 border border-neutral-200 rounded-lg flex items-center gap-4">
      <div className="w-10 h-10 bg-neutral-50 flex items-center justify-center text-neutral-500 border border-neutral-100 rounded-lg">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mb-0.5">
          {title}
        </p>
        <p className="text-xl font-medium text-neutral-900 tracking-tight">{value}</p>
      </div>
    </div>
  );
}

function ReceiptBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border border-neutral-100 rounded-lg p-4 bg-neutral-50/60">
      <p className="text-[10px] uppercase tracking-wider text-neutral-400 mb-2">{label}</p>
      {children}
    </div>
  );
}
