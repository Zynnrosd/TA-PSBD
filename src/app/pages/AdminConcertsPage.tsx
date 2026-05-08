import { useState, ReactNode, FormEvent, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Search,
  Pencil,
  Archive,
  RotateCcw,
  Trash2,
  X,
  Music2,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  DollarSign,
  Users,
  Tag,
  Image as ImageIcon,
  AlignLeft,
  Mic2,
  Info,
  LayoutDashboard,
} from 'lucide-react';
import { useData, Concert } from '../context/DataContext';
import { StatusBadge } from '../components/StatusBadge';
import { PageTransition } from '../components/PageTransition';
import { formatIDR, formatNumberWithSeparator, parseIDRInput } from '../utils/format';

type FilterStatus = 'all' | 'active' | 'archived' | 'sold_out';

const GENRES = ['Pop', 'Rock', 'Jazz', 'Hip Hop', 'Classical'];

const EMPTY_FORM = {
  title: '',
  artist: '',
  genre: GENRES[0],
  venue: '',
  city: '',
  date: '',
  time: '08:00 PM',
  price: '',
  capacity: '',
  image: '',
  description: '',
  status: 'active' as 'active' | 'archived' | 'sold_out',
};

export function AdminConcertsPage() {
  const {
    concerts,
    addConcert,
    updateConcert,
    softDeleteConcert,
    restoreConcert,
    hardDeleteConcert,
  } = useData();

  const [filter, setFilter] = useState<FilterStatus>('all');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingConcert, setEditingConcert] = useState<Concert | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const filtered = concerts.filter(c => {
    const matchFilter = filter === 'all' || c.status === filter;
    const matchSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.artist.toLowerCase().includes(search.toLowerCase()) ||
      c.venue.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const openCreate = () => {
    setEditingConcert(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (concert: Concert) => {
    setEditingConcert(concert);
    setForm({
      title: concert.title,
      artist: concert.artist,
      genre: concert.genre,
      venue: concert.venue,
      city: concert.city,
      date: concert.date,
      time: concert.time,
      price: String(concert.price),
      capacity: String(concert.capacity),
      image: concert.image,
      description: concert.description,
      status: concert.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const capacityInt = parseInt(form.capacity);

    let finalAvailableSeats = capacityInt;
    let finalStatus = form.status;

    if (editingConcert) {
      // Menghitung selisih kapasitas baru dikurangi kapasitas lama
      const capacityDiff = capacityInt - editingConcert.capacity;
      // Menambahkan selisih tersebut ke sisa kursi yang ada saat ini
      finalAvailableSeats = editingConcert.availableSeats + capacityDiff;
      // Validasi agar tidak ada kursi yang mines
      if (finalAvailableSeats < 0) {
        finalAvailableSeats = 0;
      }

      // Auto-update status konser berdasarkan ketersediaan kursi
      if (finalAvailableSeats > 0 && finalStatus === 'sold_out') {
        finalStatus = 'active';
      } else if (finalAvailableSeats === 0) {
        finalStatus = 'sold_out';
      }
    }

    const data = {
      ...form,
      price: parseFloat(form.price),
      capacity: capacityInt,
      availableSeats: finalAvailableSeats,
      status: finalStatus,
    };

    if (editingConcert) {
      void updateConcert(editingConcert.id, data);
    } else {
      void addConcert(data);
    }
    setModalOpen(false);
  };

  const handleField = (field: keyof typeof EMPTY_FORM, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handlePriceInput = (value: string) => {
    const numericValue = parseIDRInput(value);
    handleField('price', numericValue ? String(numericValue) : '');
  };

  return (
    <PageTransition className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium text-neutral-900 tracking-tight mb-1">Concerts</h1>
          <p className="text-neutral-500 text-sm mb-3 max-w-lg">
            Manage your event catalog, adjust pricing, and track seat availability in real-time.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge count={concerts.length} label="TOTAL" />
            <Badge count={concerts.filter(c => c.status === 'active').length} label="ACTIVE" />
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={openCreate}
          className="flex items-center justify-center gap-2 px-5 py-2.5 text-white bg-neutral-900 hover:bg-neutral-800 transition-colors font-medium text-sm rounded-lg"
        >
          <Plus className="w-4 h-4" /> Add Concert
        </motion.button>
      </div>

      {/* FILTERS */}
      <div className="bg-white border border-neutral-200 p-3 flex flex-col md:flex-row gap-3 items-center rounded-lg">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, artist, venue..."
            className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 border-none text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-300 transition-all rounded-sm"
          />
        </div>
        <div className="flex w-full md:w-auto gap-1 bg-neutral-50 p-1 border border-neutral-200 rounded-sm overflow-x-auto hide-scrollbar">
          {(['all', 'active', 'sold_out', 'archived'] as FilterStatus[]).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-xs whitespace-nowrap transition-all uppercase tracking-wider font-medium rounded-sm ${
                filter === f
                  ? 'bg-white text-neutral-900 border border-neutral-200'
                  : 'text-neutral-500 hover:text-neutral-700'
              }`}
            >
              {f.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* CONCERT LIST */}
      <div className="grid grid-cols-1 gap-3">
        {filtered.map((concert, i) => (
          <motion.div
            key={concert.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="group rounded-lg bg-white border border-neutral-200 p-4 hover:border-neutral-300 transition-all flex flex-col md:flex-row items-center gap-5"
          >
            <div className="flex items-center gap-4 flex-1 w-full">
              <div className="relative w-16 h-16 overflow-hidden flex-shrink-0 border border-neutral-100 rounded-sm">
                <img
                  src={concert.image}
                  alt={concert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base text-neutral-900 font-medium tracking-tight truncate">
                  {concert.title}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-[11px] text-neutral-600 font-medium uppercase tracking-wider">
                    {concert.artist}
                  </p>
                  <span className="w-1 h-1 bg-neutral-300" />
                  <p className="text-[11px] text-neutral-500">{concert.genre}</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-2 flex-1 text-neutral-500">
              <MapPin className="w-4 h-4 text-neutral-300" />
              <p className="text-sm font-medium truncate">{concert.venue}</p>
            </div>

            <div className="flex items-center justify-between w-full md:w-auto gap-6 pr-2">
              <div className="text-right">
                <span className="block text-lg text-neutral-900 font-medium tracking-tight mb-1">
                  {formatIDR(concert.price)}
                </span>
                <StatusBadge status={concert.status} />
              </div>
              <div className="flex items-center gap-1 bg-neutral-50 p-1 border border-neutral-100 rounded-sm">
                <ActionBtn
                  icon={<Pencil className="w-4 h-4" />}
                  onClick={() => openEdit(concert)}
                />
                {concert.status !== 'archived' ? (
                  <ActionBtn
                    icon={<Archive className="w-4 h-4" />}
                    onClick={() => softDeleteConcert(concert.id)}
                  />
                ) : (
                  <ActionBtn
                    icon={<RotateCcw className="w-4 h-4" />}
                    onClick={() => restoreConcert(concert.id)}
                  />
                )}
                <ActionBtn
                  icon={<Trash2 className="w-4 h-4 text-neutral-500" />}
                  onClick={() => setDeleteConfirm(concert.id)}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* MODAL FORM */}
      <AnimatePresence>
        {modalOpen && (
          <Modal
            title={editingConcert ? 'Modify Concert' : 'New Experience'}
            onClose={() => setModalOpen(false)}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Section: Basic Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-full flex items-center gap-2 border-b border-neutral-100 pb-2">
                  <Info className="w-4 h-4 text-neutral-400" />
                  <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                    Basic Information
                  </h3>
                </div>
                <Field label="Concert Title" icon={<Music2 className="w-3 h-3" />} required>
                  <input
                    value={form.title}
                    onChange={e => handleField('title', e.target.value)}
                    required
                    placeholder="Tour Name"
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="Artist Name" icon={<Mic2 className="w-3 h-3" />} required>
                  <input
                    value={form.artist}
                    onChange={e => handleField('artist', e.target.value)}
                    required
                    placeholder="Main Performer"
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="Music Genre" icon={<Tag className="w-3 h-3" />}>
                  <select
                    value={form.genre}
                    onChange={e => handleField('genre', e.target.value)}
                    className={INPUT_CLASS}
                  >
                    {GENRES.map(g => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </Field>

                {editingConcert && (
                  <Field label="Current Status" icon={<LayoutDashboard className="w-3 h-3" />}>
                    <select
                      value={form.status}
                      onChange={e => handleField('status', e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="active">Active</option>
                      <option value="sold_out">Sold Out</option>
                      <option value="archived">Archived</option>
                    </select>
                  </Field>
                )}
              </div>

              {/* Section: Logistics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-full flex items-center gap-2 border-b border-neutral-100 pb-2 pt-2">
                  <MapPin className="w-4 h-4 text-neutral-400" />
                  <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                    Logistics
                  </h3>
                </div>
                <Field label="Venue" icon={<MapPin className="w-3 h-3" />} required>
                  <input
                    value={form.venue}
                    onChange={e => handleField('venue', e.target.value)}
                    required
                    placeholder="Arena/Stadium"
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="City" icon={<MapPin className="w-3 h-3" />} required>
                  <input
                    value={form.city}
                    onChange={e => handleField('city', e.target.value)}
                    required
                    placeholder="City Location"
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="Show Date" icon={<Calendar className="w-3 h-3" />} required>
                  <input
                    type="date"
                    min={todayStr}
                    value={form.date}
                    onChange={e => handleField('date', e.target.value)}
                    required
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="Start Time" icon={<Clock className="w-3 h-3" />}>
                  <input
                    value={form.time}
                    onChange={e => handleField('time', e.target.value)}
                    placeholder="08:00 PM"
                    className={INPUT_CLASS}
                  />
                </Field>
              </div>

              {/* Section: Pricing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-full flex items-center gap-2 border-b border-neutral-100 pb-2 pt-2">
                  <DollarSign className="w-4 h-4 text-neutral-400" />
                  <h3 className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                    Sales
                  </h3>
                </div>
                <Field label="Base Price (IDR)" icon={<DollarSign className="w-3 h-3" />} required>
                  <input
                    inputMode="numeric"
                    value={formatNumberWithSeparator(parseInt(form.price, 10) || 0)}
                    onChange={e => handlePriceInput(e.target.value)}
                    required
                    placeholder="e.g., 150000"
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="Max Capacity" icon={<Users className="w-3 h-3" />} required>
                  <input
                    type="number"
                    value={form.capacity}
                    onChange={e => handleField('capacity', e.target.value)}
                    required
                    min="1"
                    placeholder="Total Seats"
                    className={INPUT_CLASS}
                  />
                </Field>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-100">
                <Field label="Poster Image URL" icon={<ImageIcon className="w-3 h-3" />}>
                  <input
                    value={form.image}
                    onChange={e => handleField('image', e.target.value)}
                    placeholder="https://..."
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label="About the Event" icon={<AlignLeft className="w-3 h-3" />}>
                  <textarea
                    value={form.description}
                    onChange={e => handleField('description', e.target.value)}
                    rows={3}
                    className={`${INPUT_CLASS} resize-none`}
                    placeholder="What makes this concert special?"
                  />
                </Field>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 border border-neutral-200 text-neutral-600 font-medium text-sm hover:bg-neutral-50 transition-colors rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-white bg-neutral-900 font-medium text-sm hover:bg-neutral-800 transition-colors rounded-lg"
                >
                  {editingConcert ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </Modal>
        )}
      </AnimatePresence>

      {/* DELETE CONFIRM */}
      <AnimatePresence>
        {deleteConfirm && (
          <Modal title="Confirm Delete" onClose={() => setDeleteConfirm(null)}>
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-neutral-50 border border-neutral-200 flex items-center justify-center mx-auto mb-4 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-neutral-500" />
              </div>
              <h3 className="text-base font-medium text-neutral-900 mb-1">Delete Permanently?</h3>
              <p className="text-sm text-neutral-500 mb-8 max-w-xs mx-auto leading-relaxed">
                This action will remove all concert data from our database. This cannot be
                recovered.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="flex-1 py-2.5 border border-neutral-200 font-medium text-neutral-600 transition-colors hover:bg-neutral-50 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    hardDeleteConcert(deleteConfirm);
                    setDeleteConfirm(null);
                  }}
                  className="flex-1 py-2.5 bg-neutral-900 text-white font-medium hover:bg-neutral-800 transition-colors rounded-lg"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}

// Helpers
const INPUT_CLASS =
  'w-full px-4 py-2.5 border border-neutral-200 bg-white text-sm text-neutral-900 focus:ring-1 focus:ring-neutral-300 focus:border-neutral-400 outline-none transition-colors placeholder:text-neutral-400 rounded-lg';

function Badge({ count, label }: { count: number; label: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1 border border-neutral-200 text-neutral-600 rounded-lg">
      <span className="text-xs font-medium">{count}</span>
      <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">{label}</span>
    </div>
  );
}

function Field({
  label,
  required,
  children,
  icon,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-medium uppercase tracking-wider">
        {icon} {label} {required && <span className="text-neutral-900">*</span>}
      </label>
      {children}
    </div>
  );
}

function ActionBtn({ icon, onClick }: { icon: ReactNode; onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="w-8 h-8 flex items-center justify-center text-neutral-600 hover:bg-white hover:border-neutral-200 border border-transparent transition-all rounded"
    >
      {icon}
    </motion.button>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-neutral-900/30 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.98, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.98, y: 10 }}
        className="bg-white border border-neutral-200 shadow-lg w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col rounded-lg"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 bg-neutral-50">
          <h2 className="text-neutral-900 font-medium text-base tracking-tight">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-neutral-400 hover:bg-white hover:text-neutral-900 hover:border-neutral-200 transition-all border border-transparent rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 md:p-8 overflow-y-auto hide-scrollbar">{children}</div>
      </motion.div>
    </motion.div>
  );
}
