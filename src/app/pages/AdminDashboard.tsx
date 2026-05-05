import React, { useMemo, useEffect, useState } from 'react';
import {
  Users,
  UserCheck,
  UserPlus,
  DollarSign,
  Calendar,
  Crown,
  BarChart3,
  PieChart as PieChartIcon,
  Filter,
  Loader2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useData } from '../context/DataContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } },
};

// Monochrome color palette for pie chart
type PieFilter = 'concert' | 'genre' | 'status';

const PIE_COLORS = [
  '#171717', // neutral-900
  '#404040', // neutral-700
  '#525252', // neutral-600
  '#737373', // neutral-500
  '#A3A3A3', // neutral-400
  '#D4D4D4', // neutral-300
];

export function AdminDashboard() {
  const { concerts, users, tickets, loadingData, loadingUsers, fetchUsers } = useData();
  const [pieFilter, setPieFilter] = useState<PieFilter>('concert');
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // User analytics
  const userStats = useMemo(() => {
    const totalUsers = users.length;
    const activeUserIds = new Set(tickets.map(t => t.userId));
    const activeUsers = activeUserIds.size;

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const newUsersThisMonth = users.filter(u => {
      const createdAt = new Date(u.createdAt);
      return createdAt >= startOfMonth;
    }).length;

    return { totalUsers, activeUsers, newUsersThisMonth };
  }, [users, tickets]);

  // Revenue calculations - use tickets data for accuracy
  const revenueStats = useMemo(() => {
    const totalRevenue = tickets.reduce((acc, ticket) => acc + ticket.totalPrice, 0);
    return { totalRevenue };
  }, [tickets]);

  // Bar chart data (top 5 concerts by revenue from actual tickets)
  const barChartData = useMemo(() => {
    // Aggregate revenue by concert from tickets
    const concertRevenue = new Map<string, { name: string; revenue: number; tickets: number }>();

    tickets.forEach(ticket => {
      const concert = concerts.find(c => c.id === ticket.concertId);
      if (concert) {
        const existing = concertRevenue.get(concert.id);
        if (existing) {
          existing.revenue += ticket.totalPrice;
          existing.tickets += ticket.quantity;
        } else {
          concertRevenue.set(concert.id, {
            name:
              concert.title.length > 15 ? `${concert.title.substring(0, 15)}...` : concert.title,
            revenue: ticket.totalPrice,
            tickets: ticket.quantity,
          });
        }
      }
    });

    return Array.from(concertRevenue.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [tickets, concerts]);

  // Pie chart data based on filter - using tickets data for accuracy
  const pieChartData = useMemo(() => {
    if (pieFilter === 'concert') {
      // Aggregate by concert from tickets
      const concertMap = new Map<string, { name: string; value: number }>();
      tickets.forEach(ticket => {
        const concert = concerts.find(c => c.id === ticket.concertId);
        if (concert) {
          const name =
            concert.title.length > 12 ? `${concert.title.substring(0, 12)}...` : concert.title;
          concertMap.set(concert.id, {
            name,
            value: (concertMap.get(concert.id)?.value || 0) + ticket.totalPrice,
          });
        }
      });
      return Array.from(concertMap.values())
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
    } else if (pieFilter === 'genre') {
      // Aggregate by genre from tickets
      const genreMap = new Map<string, number>();
      tickets.forEach(ticket => {
        const concert = concerts.find(c => c.id === ticket.concertId);
        if (concert) {
          genreMap.set(concert.genre, (genreMap.get(concert.genre) || 0) + ticket.totalPrice);
        }
      });
      return Array.from(genreMap.entries())
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 6);
    } else {
      // Aggregate by status from tickets
      const statusMap = new Map<string, number>();
      tickets.forEach(ticket => {
        const concert = concerts.find(c => c.id === ticket.concertId);
        if (concert) {
          statusMap.set(concert.status, (statusMap.get(concert.status) || 0) + ticket.totalPrice);
        }
      });
      return Array.from(statusMap.entries())
        .map(([name, value]) => ({ name: name.replace('_', ' '), value }))
        .sort((a, b) => b.value - a.value);
    }
  }, [tickets, concerts, pieFilter]);

  // Top selling concerts for list - based on actual ticket sales
  const topConcerts = useMemo(() => {
    // Calculate tickets sold per concert from tickets data
    const concertSales = new Map<string, number>();
    tickets.forEach(ticket => {
      concertSales.set(
        ticket.concertId,
        (concertSales.get(ticket.concertId) || 0) + ticket.quantity
      );
    });

    // Sort concerts by actual sales
    return [...concerts]
      .sort((a, b) => (concertSales.get(b.id) || 0) - (concertSales.get(a.id) || 0))
      .slice(0, 3);
  }, [concerts, tickets]);

  // Custom tooltip formatter
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Loading state
  if (loadingData || loadingUsers) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
          <p className="text-sm text-neutral-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl font-medium text-neutral-900 tracking-tight">System Overview</h1>
          <div className="flex items-center gap-2 text-neutral-500 text-sm mt-1">
            <Calendar className="w-4 h-4" />
            {today}
          </div>
        </div>
      </motion.div>

      {/* Stats Grid - 4 cards including Revenue */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          title="Total Revenue"
          value={formatCurrency(revenueStats.totalRevenue)}
          subtitle="Gross revenue from all events"
          icon={DollarSign}
        />
        <StatCard
          title="Total Users"
          value={userStats.totalUsers.toLocaleString()}
          subtitle="Registered accounts"
          icon={Users}
        />
        <StatCard
          title="Active Users"
          value={userStats.activeUsers.toLocaleString()}
          subtitle="Users with bookings"
          icon={UserCheck}
        />
        <StatCard
          title="New This Month"
          value={userStats.newUsersThisMonth.toLocaleString()}
          subtitle="New registrations"
          icon={UserPlus}
        />
      </motion.div>

      {/* Row 2: Top Concerts + Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Concerts */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-neutral-200 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
                Top Selling Concerts
              </h2>
              <p className="text-xs text-neutral-400 uppercase tracking-wider mt-0.5">
                Based on ticket sales
              </p>
            </div>
            <Crown className="w-5 h-5 text-neutral-400" />
          </div>

          <div className="space-y-5">
            {topConcerts.length === 0 && (
              <p className="text-center text-neutral-400 text-sm py-10">
                No concerts available yet.
              </p>
            )}

            {topConcerts.map((concert, idx) => {
              // Calculate sold from actual tickets data
              const sold = tickets
                .filter(t => t.concertId === concert.id)
                .reduce((sum, t) => sum + t.quantity, 0);
              const percentage = Math.round((sold / concert.capacity) * 100) || 0;

              return (
                <div key={concert.id} className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <span className="text-lg font-medium text-neutral-300 w-6">{idx + 1}</span>
                  <img
                    src={concert.image}
                    alt={concert.title}
                    className="w-14 h-14 object-cover border border-neutral-100 rounded-sm"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-neutral-900 text-sm truncate">
                      {concert.title}
                    </h3>
                    <p className="text-xs text-neutral-500">{concert.artist}</p>

                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex-1 h-1 bg-neutral-100 overflow-hidden rounded-full">
                        <div
                          className="h-full bg-neutral-900 transition-all duration-700 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-neutral-600">{percentage}%</span>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block whitespace-nowrap">
                    <p className="text-sm font-medium text-neutral-900">
                      {sold.toLocaleString()} / {concert.capacity.toLocaleString()}
                    </p>
                    <p className="text-[10px] uppercase text-neutral-400 tracking-wider">Tickets</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Revenue Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white border border-neutral-200 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
                Revenue by Concert
              </h2>
              <p className="text-xs text-neutral-400 uppercase tracking-wider mt-0.5">
                Top 5 grossing events
              </p>
            </div>
            <div className="p-2 bg-neutral-50 text-neutral-600 border border-neutral-100 rounded-lg">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>

          <div className="h-64">
            {barChartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-neutral-400">
                No revenue data available
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 10, fill: '#737373' }}
                    tickLine={false}
                    axisLine={{ stroke: '#E5E5E5' }}
                    interval={0}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#737373' }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={value => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value: number) => [formatCurrency(value), 'Revenue']}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E5E5',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="revenue" fill="#171717" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>
      </div>

      {/* Row 3: Pie Chart Filter + Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white border border-neutral-200 rounded-lg p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium text-neutral-900 tracking-tight">
              Revenue Distribution
            </h2>
          </div>
          <p className="text-xs text-neutral-400 uppercase tracking-wider mb-4">Filter by</p>

          <div className="space-y-2">
            {(['concert', 'genre', 'status'] as PieFilter[]).map(filter => (
              <button
                key={filter}
                onClick={() => setPieFilter(filter)}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                  pieFilter === filter
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <span className="capitalize">By {filter}</span>
                {pieFilter === filter && <PieChartIcon className="w-4 h-4" />}
              </button>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-100">
            <p className="text-xs text-neutral-400 leading-relaxed">
              View revenue breakdown across different dimensions. Switch between concert, genre, or
              status views.
            </p>
          </div>
        </motion.div>

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 bg-white border border-neutral-200 rounded-lg p-6"
        >
          <div className="h-80">
            {pieChartData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-neutral-400">
                No data available for selected filter
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieChartData.map((_item, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [formatCurrency(value), name]}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #E5E5E5',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            {pieChartData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                />
                <span className="text-xs text-neutral-600">{item.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
      className="bg-white p-5 border border-neutral-200 hover:border-neutral-300 transition-colors cursor-default rounded-lg"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-neutral-50 border border-neutral-100 text-neutral-600 rounded-lg">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-medium text-neutral-900 tracking-tight mb-0.5">{value}</h3>
        <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{title}</p>
        <p className="text-[10px] text-neutral-400 mt-1.5">{subtitle}</p>
      </div>
    </motion.div>
  );
}
