/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from './AuthContext';

// INTERFACES (Sesuai dengan database Supabase)
export interface Concert {
  id: string;
  title: string;
  artist: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  capacity: number;
  availableSeats: number;
  genre: string;
  description: string;
  image: string;
  status: 'active' | 'archived' | 'sold_out';
  createdAt: string;
}

export interface Ticket {
  id: string;
  concertId: string;
  userId: string;
  seatCategory: string;
  quantity: number;
  totalPrice: number;
  paymentMethod: string;
  status: 'pending' | 'booked' | 'cancelled';
  bookingTimestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar_url?: string;
  createdAt: string;
}

// Supabase database row types
interface SupabaseConcert {
  id: string;
  title: string;
  artist: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  price: number;
  capacity: number;
  available_seats: number;
  genre: string;
  description: string;
  image: string;
  status: 'active' | 'archived' | 'sold_out';
  created_at: string | null;
}

interface SupabaseBooking {
  id: string;
  concert_id: string;
  user_id: string;
  seat_category: string;
  quantity: number;
  total_price: number;
  payment_method: string | null;
  status: 'pending' | 'booked' | 'cancelled';
  booking_timestamp: string;
}

interface SupabaseUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  avatar_url: string | null;
  created_at: string | null;
}

interface DataContextType {
  concerts: Concert[];
  tickets: Ticket[];
  users: User[];
  loadingData: boolean;
  loadingUsers: boolean;
  getConcert: (id: string) => Concert | undefined;
  getTicket: (id: string) => Ticket | undefined;
  getUser: (id: string) => User | undefined;
  getUserTickets: (userId: string) => Ticket[];
  getPendingTickets: (userId: string) => Ticket[];
  payTicket: (ticketId: string) => Promise<{ success: boolean; message: string }>;
  refreshData: () => Promise<void>;
  fetchUsers: () => Promise<void>;

  addConcert: (data: Omit<Concert, 'id' | 'createdAt'>) => Promise<void>;
  updateConcert: (id: string, data: Partial<Concert>) => Promise<void>;
  softDeleteConcert: (id: string) => Promise<void>;
  restoreConcert: (id: string) => Promise<void>;
  hardDeleteConcert: (id: string) => Promise<void>;
  bookTicket: (
    concertId: string,
    category: string,
    quantity: number,
    paymentMethod: string
  ) => Promise<{ success: boolean; message?: string; ticketId?: string }>;
  cancelBooking: (ticketId: string) => Promise<{ success: boolean; message?: string }>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const [concerts, setConcerts] = useState<Concert[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // FUNGSI AMBIL DATA DARI SUPABASE
  const fetchAllData = useCallback(async () => {
    setLoadingData(true);
    try {
      const { data: concertData, error: concertErr } = await supabase
        .from('concerts')
        .select('*')
        .order('date', { ascending: true });

      if (concertErr) {
        throw concertErr;
      }

      const formattedConcerts: Concert[] = ((concertData as SupabaseConcert[]) || []).map(c => ({
        id: c.id,
        title: c.title,
        artist: c.artist,
        date: c.date,
        time: c.time,
        venue: c.venue,
        city: c.city,
        price: c.price,
        capacity: c.capacity,
        availableSeats: c.available_seats,
        genre: c.genre,
        description: c.description,
        image: c.image,
        status: c.status,
        createdAt: c.created_at || '',
      }));
      setConcerts(formattedConcerts);

      if (currentUser) {
        // Admin sees all bookings, regular users see only their own
        const isAdmin = currentUser.role === 'admin';
        const query = supabase
          .from('bookings')
          .select('*')
          .order('booking_timestamp', { ascending: false });

        if (!isAdmin) {
          query.eq('user_id', currentUser.id);
        }

        const { data: ticketData, error: ticketErr } = await query;

        if (ticketErr) {
          throw ticketErr;
        }

        const formattedTickets: Ticket[] = ((ticketData as SupabaseBooking[]) || []).map(t => ({
          id: t.id,
          concertId: t.concert_id,
          userId: t.user_id,
          seatCategory: t.seat_category,
          quantity: t.quantity,
          totalPrice: t.total_price,
          paymentMethod: t.payment_method || '',
          status: t.status,
          bookingTimestamp: t.booking_timestamp,
        }));
        setTickets(formattedTickets);
      } else {
        setTickets([]);
      }
    } catch (err) {
      console.error('Error fetching data from Supabase:', err);
    } finally {
      setLoadingData(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchAllData();
  }, [currentUser, fetchAllData]);

  // HELPER FUNCTIONS
  const getConcert = (id: string) => concerts.find(c => c.id === id);
  const getTicket = (id: string) => tickets.find(t => t.id === id);
  const getUser = (id: string) => users.find(u => u.id === id);
  const getUserTickets = (userId: string) =>
    tickets.filter(t => t.userId === userId && t.status === 'booked');
  const getPendingTickets = (userId: string) =>
    tickets.filter(t => t.userId === userId && t.status === 'pending');

  // Fetch all users (for admin)
  const fetchUsers = useCallback(async () => {
    setLoadingUsers(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      const formattedUsers: User[] = ((data as SupabaseUser[]) || []).map(u => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: u.role,
        avatar_url: u.avatar_url || undefined,
        createdAt: u.created_at || '',
      }));
      setUsers(formattedUsers);
    } catch (err) {
      console.error('Error fetching users:', err);
    } finally {
      setLoadingUsers(false);
    }
  }, []);

  // FUNGSI BAYAR TIKET
  const payTicket = async (ticketId: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: 'booked' })
        .eq('id', ticketId);

      if (error) {
        return { success: false, message: error.message };
      }

      setTickets(prev => prev.map(t => (t.id === ticketId ? { ...t, status: 'booked' } : t)));
      return { success: true, message: 'Payment successful!' };
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      return { success: false, message: errorMessage };
    }
  };

  // FUNGSI CRUD ADMIN & BOOKING
  const mapToSupabaseConcert = (data: Partial<Concert>): Record<string, unknown> => {
    const dbData: Record<string, unknown> = { ...data };
    if (data.availableSeats !== undefined) {
      dbData.available_seats = data.availableSeats;
      delete dbData.availableSeats;
    }
    return dbData;
  };

  const addConcert = async (data: Omit<Concert, 'id' | 'createdAt'>) => {
    const dbData = mapToSupabaseConcert(data);
    const { error } = await supabase.from('concerts').insert([dbData]);
    if (error) {
      console.error('Error adding concert:', error);
      console.error(`Gagal menambahkan konser: ${error.message}`);
    } else {
      fetchAllData();
    }
  };

  const updateConcert = async (id: string, data: Partial<Concert>) => {
    const dbData = mapToSupabaseConcert(data);
    const { error } = await supabase.from('concerts').update(dbData).eq('id', id);
    if (error) {
      console.error('Error updating concert:', error);
      console.error(`Gagal mengupdate konser: ${error.message}`);
    } else {
      fetchAllData();
    }
  };

  const softDeleteConcert = async (id: string) => {
    await updateConcert(id, { status: 'archived' });
  };

  const restoreConcert = async (id: string) => {
    await updateConcert(id, { status: 'active' });
  };

  const hardDeleteConcert = async (id: string) => {
    const { error } = await supabase.from('concerts').delete().eq('id', id);
    if (error) {
      console.error('Error deleting concert:', error);
      console.error('Gagal menghapus konser permanen karena ada transaksi yang terhubung.');
    } else {
      fetchAllData();
    }
  };

  // Init booking & sinkronisasi stok via optimistic update
  const bookTicket = async (
    concertId: string,
    category: string,
    quantity: number,
    paymentMethod: string
  ) => {
    try {
      if (!currentUser) {
        throw new Error('Anda harus login untuk memesan tiket.');
      }

      const targetConcert = concerts.find(c => c.id === concertId);
      if (!targetConcert) {
        throw new Error('Konser tidak ditemukan.');
      }

      if (targetConcert.availableSeats < quantity) {
        throw new Error('Sisa kursi tidak mencukupi untuk jumlah pesanan ini.');
      }

      let multiplier = 1;
      if (category === 'VIP') {
        multiplier = 1.5;
      }
      if (category === 'VVIP') {
        multiplier = 2.5;
      }

      const subtotal = targetConcert.price * multiplier * quantity;
      const calculatedTotalPrice = subtotal + subtotal * 0.05;

      // Handle booking: Optimistic update untuk responsivitas UI
      const newAvailableSeats = targetConcert.availableSeats - quantity;
      const newStatus = newAvailableSeats <= 0 ? 'sold_out' : targetConcert.status;

      setConcerts(prev =>
        prev.map(c =>
          c.id === concertId ? { ...c, availableSeats: newAvailableSeats, status: newStatus } : c
        )
      );

      // Push data booking ke tabel 'bookings' Supabase
      const { data, error: insertError } = await supabase
        .from('bookings')
        .insert([
          {
            concert_id: concertId,
            user_id: currentUser.id,
            seat_category: category,
            quantity: quantity,
            total_price: calculatedTotalPrice,
            payment_method: paymentMethod,
            status: 'pending',
          },
        ])
        .select();

      if (insertError) {
        // Rollback state konser jika transaksi booking gagal
        await fetchAllData();
        throw insertError;
      }

      // Update ketersediaan kursi pada tabel 'concerts'-
      const { error: updateError } = await supabase
        .from('concerts')
        .update({
          available_seats: newAvailableSeats,
          status: newStatus,
        })
        .eq('id', concertId);

      if (updateError) {
        console.error('Supabase RLS memblokir pemotongan kursi:', updateError);
      }

      if (data && data[0]) {
        const newBooking = data[0] as SupabaseBooking;
        const newTicket: Ticket = {
          id: newBooking.id,
          concertId: newBooking.concert_id,
          userId: newBooking.user_id,
          seatCategory: newBooking.seat_category,
          quantity: newBooking.quantity,
          totalPrice: newBooking.total_price,
          paymentMethod: newBooking.payment_method || '',
          status: newBooking.status,
          bookingTimestamp: newBooking.booking_timestamp,
        };
        setTickets(prev => [newTicket, ...prev]);
      }

      return { success: true, ticketId: data?.[0]?.id };
    } catch (error: unknown) {
      console.error('Booking error:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      return { success: false, message: errorMessage };
    }
  };

  // Cancel booking and restore seats
  const cancelBooking = async (ticketId: string) => {
    try {
      const ticket = tickets.find(t => t.id === ticketId);
      if (!ticket) {
        return { success: false, message: 'Booking not found in local state' };
      }

      const concert = concerts.find(c => c.id === ticket.concertId);
      if (!concert) {
        return { success: false, message: 'Concert not found' };
      }

      console.warn('Attempting to cancel booking:', ticketId);

      // Update booking status to cancelled in Supabase
      const { data: updateData, error: updateBookingError } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', ticketId)
        .eq('status', 'pending')
        .select();

      if (updateBookingError) {
        console.error('Supabase update error:', updateBookingError);
        return {
          success: false,
          message: `Failed to cancel booking: ${updateBookingError.message}. This may be due to insufficient permissions (RLS policy).`,
        };
      }

      console.warn('Update response:', updateData);

      // Verify the update actually worked by checking if any rows were updated
      if (!updateData || updateData.length === 0) {
        console.error('No rows were updated - RLS policy may be blocking the operation');
        return {
          success: false,
          message:
            'Booking could not be cancelled. Please check if you have permission to cancel this booking or if it has already been processed.',
        };
      }

      // Restore available seats
      const newAvailableSeats = concert.availableSeats + ticket.quantity;
      const newStatus = concert.status === 'sold_out' ? 'active' : concert.status;

      const { error: updateError } = await supabase
        .from('concerts')
        .update({
          available_seats: newAvailableSeats,
          status: newStatus,
        })
        .eq('id', concert.id);

      if (updateError) {
        console.error('Error restoring seats:', updateError);
        // Still consider success since booking was deleted
      }

      // Verify cancellation by checking the booking status in Supabase
      console.warn('Verifying cancellation by fetching fresh data...');
      const { data: verifyData, error: verifyError } = await supabase
        .from('bookings')
        .select('status')
        .eq('id', ticketId)
        .maybeSingle();

      if (verifyError) {
        console.error('Verification query failed:', verifyError);
        return {
          success: false,
          message: 'Failed to verify booking cancellation. Please try again or contact support.',
        };
      }

      if (verifyData && verifyData.status !== 'cancelled') {
        console.error('Ticket status was not updated after cancellation and refresh!');
        return {
          success: false,
          message: 'Booking cancellation was not persisted. Please try again or contact support.',
        };
      }

      await fetchAllData();

      console.warn('Booking successfully cancelled and verified');
      return { success: true };
    } catch (error: unknown) {
      console.error('Cancel booking error:', error);
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      return { success: false, message: errorMessage };
    }
  };

  return (
    <DataContext.Provider
      value={{
        concerts,
        tickets,
        users,
        loadingData,
        loadingUsers,
        getConcert,
        getTicket,
        getUser,
        getUserTickets,
        getPendingTickets,
        payTicket,
        refreshData: fetchAllData,
        fetchUsers,
        addConcert,
        updateConcert,
        softDeleteConcert,
        restoreConcert,
        hardDeleteConcert,
        bookTicket,
        cancelBooking,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
