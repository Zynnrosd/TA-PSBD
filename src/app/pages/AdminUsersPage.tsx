import { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Users, UserCheck, UserPlus, Download, Loader2, Ticket, Mail } from 'lucide-react';
import { useData } from '../context/DataContext';

export function AdminUsersPage() {
  const { users, tickets, loadingUsers, loadingData, fetchUsers } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'user'>('all');

  // Fetch users on mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Calculate user stats
  const userStats = useMemo(() => {
    const totalUsers = users.length;

    // Active users = users with at least 1 booking
    const activeUserIds = new Set(tickets.map(t => t.userId));
    const activeUsers = activeUserIds.size;

    // New users this month
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const newUsersThisMonth = users.filter(u => {
      const createdAt = new Date(u.createdAt);
      return createdAt >= startOfMonth;
    }).length;

    return { totalUsers, activeUsers, newUsersThisMonth };
  }, [users, tickets]);

  // Filter users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, searchQuery, roleFilter]);

  // Get ticket count for a user
  const getUserTicketCount = (userId: string) => {
    return tickets.filter(t => t.userId === userId).length;
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (filteredUsers.length === 0) {
      console.error('No users to export!');
      return;
    }
    const headers = ['User ID', 'Name', 'Email', 'Role', 'Ticket Count', 'Joined Date'];
    const csvRows = filteredUsers.map(u =>
      [
        u.id,
        u.name,
        u.email,
        u.role,
        getUserTicketCount(u.id),
        new Date(u.createdAt).toLocaleDateString(),
      ].join(',')
    );
    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Users_${new Date().getTime()}.csv`);
    link.click();
  };

  // Loading state
  if (loadingUsers || loadingData) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-neutral-400" />
          <p className="text-sm text-neutral-500">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium text-neutral-900 tracking-tight mb-1">
            User Management
          </h1>
          <p className="text-neutral-500 text-sm mb-3 max-w-lg">
            View and manage all registered users, their activity, and ticket history.
          </p>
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

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
      </div>

      {/* Filters */}
      <div className="bg-white border border-neutral-200 rounded-lg p-3 flex flex-col md:flex-row gap-3 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border-none text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-300 transition-all rounded-lg"
          />
        </div>

        <div className="relative w-full md:w-auto">
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value as 'all' | 'admin' | 'user')}
            className="w-full appearance-none pl-4 pr-10 py-2.5 bg-neutral-50 border-none text-sm font-medium text-neutral-700 focus:ring-1 focus:ring-neutral-300 outline-none cursor-pointer rounded-lg"
          >
            <option value="all">All Roles</option>
            <option value="admin">Administrators</option>
            <option value="user">Users</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white border border-neutral-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-neutral-50 border-b border-neutral-100">
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Tickets
                </th>
                <th className="px-6 py-4 text-xs font-medium text-neutral-400 uppercase tracking-wider">
                  Joined Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-50">
              {filteredUsers.map((user, i) => {
                const ticketCount = getUserTicketCount(user.id);

                return (
                  <motion.tr
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.02 }}
                    key={user.id}
                    className="hover:bg-neutral-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {user.avatar_url ? (
                          <img
                            src={user.avatar_url}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover border border-neutral-200"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700 font-semibold text-sm">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium text-neutral-900">{user.name}</p>
                          <p className="text-xs text-neutral-500 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {user.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full ${
                          user.role === 'admin'
                            ? 'bg-neutral-900 text-white'
                            : 'bg-neutral-100 text-neutral-700'
                        }`}
                      >
                        {user.role === 'admin' ? 'Administrator' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Ticket className="w-4 h-4 text-neutral-400" />
                        <span className="text-sm text-neutral-700">
                          {ticketCount} ticket{ticketCount !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-neutral-600">
                        {new Date(user.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>

          {filteredUsers.length === 0 && (
            <div className="py-16 text-center">
              <Users className="w-10 h-10 text-neutral-200 mx-auto mb-3" />
              <p className="text-sm text-neutral-400">No users found matching your criteria.</p>
            </div>
          )}
        </div>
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
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 border border-neutral-200 rounded-lg flex items-center gap-4"
    >
      <div className="w-10 h-10 bg-neutral-50 flex items-center justify-center text-neutral-500 border border-neutral-100 rounded-lg">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider mb-0.5">
          {title}
        </p>
        <p className="text-2xl font-medium text-neutral-900 tracking-tight">{value}</p>
        <p className="text-[10px] text-neutral-400 mt-0.5">{subtitle}</p>
      </div>
    </motion.div>
  );
}
