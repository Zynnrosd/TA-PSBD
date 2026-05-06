import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  ShieldCheck,
  Settings,
  Save,
  Loader2,
  Calendar,
  MapPin,
  CheckCircle,
  Ticket,
  DollarSign,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PageTransition } from '../components/PageTransition';
import { supabase } from '../../lib/supabase';
import { formatIDR } from '../utils/format';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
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

export function ProfilePage() {
  const { currentUser, isAdmin } = useAuth();
  const { getUserTickets } = useData();

  // State for edit mode
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [isLoading, setIsLoading] = useState(false);

  // Get user stats
  const tickets = currentUser ? getUserTickets(currentUser.id) : [];
  const totalSpent = tickets.reduce((sum, t) => sum + t.totalPrice, 0);
  const memberSince = currentUser?.created_at
    ? new Date(currentUser.created_at).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
    : 'N/A';

  // Handle save
  const handleSave = async () => {
    if (!name.trim() || name === currentUser?.name) {
      setIsEditing(false);
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ name: name })
        .eq('id', currentUser?.id);

      if (error) {
        throw error;
      }
      window.location.reload();
    } catch (error) {
      console.error('Error updating profile:', error);
      console.error('Failed to save profile. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <PageTransition className="relative min-h-screen bg-[#FAFAFA] selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12"
        >
          <h1 className="text-zinc-900 text-4xl md:text-5xl font-medium tracking-tight mb-2">
            My Profile
          </h1>
          <p className="text-zinc-500 text-base font-normal">
            Manage your account and view your activity
          </p>
        </motion.header>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-6"
        >
          {/* Profile Card */}
          <motion.div
            variants={itemVariants}
            className="bg-white border border-zinc-200 rounded-2xl overflow-hidden"
          >
            {/* Header Banner */}
            <div className="relative h-32 bg-gradient-to-r from-zinc-900 to-zinc-800">
              <div className="absolute -bottom-16 left-6 sm:left-8">
                <div className="w-32 h-32 rounded-full bg-white p-1 shadow-lg">
                  <div className="w-full h-full rounded-full bg-zinc-100 flex items-center justify-center text-zinc-900 font-semibold text-3xl">
                    {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="pt-20 pb-8 px-6 sm:px-8">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 block">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          className="w-full px-4 py-3 bg-[#FAFAFA] border border-zinc-200 rounded-xl text-zinc-900 focus:border-zinc-400 focus:outline-none transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            setIsEditing(false);
                            setName(currentUser?.name || '');
                          }}
                          className="px-5 py-2.5 border border-zinc-300 rounded-full text-sm font-medium text-zinc-700 hover:bg-[#FAFAFA] transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleSave}
                          disabled={isLoading}
                          className="px-5 py-2.5 bg-zinc-900 rounded-full text-sm font-medium text-white hover:bg-zinc-800 transition-colors flex items-center gap-2"
                        >
                          {isLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                          Save Changes
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-2xl font-semibold text-zinc-900 tracking-tight">
                        {currentUser?.name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        {isAdmin ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 text-white text-xs font-medium rounded-full">
                            <ShieldCheck className="w-3.5 h-3.5" /> Administrator
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 text-zinc-700 text-xs font-medium rounded-full">
                            <User className="w-3.5 h-3.5" /> Member
                          </span>
                        )}
                        <span className="flex items-center gap-1.5 text-sm text-zinc-500">
                          <Mail className="w-4 h-4" /> {currentUser?.email}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-white rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
                  >
                    <Settings className="w-4 h-4" /> Edit Profile
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Stats Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard icon={Calendar} label="Member Since" value={memberSince} />
            <StatCard icon={Ticket} label="Total Bookings" value={tickets.length.toString()} />
            <StatCard icon={DollarSign} label="Total Spent" value={formatIDR(totalSpent)} />
          </motion.div>

          {/* Account Details & Security */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Account Details */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-zinc-200 rounded-2xl p-6"
            >
              <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-6">
                Account Details
              </h3>

              <div className="space-y-5">
                <DetailRow
                  icon={<User className="w-4 h-4" />}
                  label="Full Name"
                  value={currentUser?.name || ''}
                />
                <DetailRow
                  icon={<Mail className="w-4 h-4" />}
                  label="Email Address"
                  value={currentUser?.email || ''}
                />
                <DetailRow
                  icon={<ShieldCheck className="w-4 h-4" />}
                  label="Account Type"
                  value={isAdmin ? 'Administrator' : 'Standard Member'}
                />
              </div>
            </motion.div>

            {/* Security Overview */}
            <motion.div
              variants={itemVariants}
              className="bg-white border border-zinc-200 rounded-2xl p-6"
            >
              <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-6">
                Security Overview
              </h3>

              <div className="space-y-5">
                <DetailRow
                  icon={<CheckCircle className="w-4 h-4 text-green-600" />}
                  label="Account Status"
                  value="Verified"
                  valueClass="text-green-600"
                />
                <DetailRow
                  icon={<Calendar className="w-4 h-4" />}
                  label="Last Login"
                  value="Today"
                />
                <DetailRow
                  icon={<MapPin className="w-4 h-4" />}
                  label="Location"
                  value="Semarang, ID"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
}

// Stat Card Component
function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-5 hover:border-zinc-300 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center">
          <Icon className="w-5 h-5 text-zinc-600" />
        </div>
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-2xl font-semibold text-zinc-900">{value}</p>
    </div>
  );
}

// Detail Row Component
function DetailRow({
  icon,
  label,
  value,
  valueClass = 'text-zinc-900',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-xl bg-[#FAFAFA] flex items-center justify-center text-zinc-500 flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1">{label}</p>
        <p className={`text-sm font-medium truncate ${valueClass}`}>{value}</p>
      </div>
    </div>
  );
}
