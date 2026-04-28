import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, CreditCard, Loader2 } from 'lucide-react';
import { format, isPast, intervalToDuration } from 'date-fns';
import { Link } from 'react-router-dom';

const MyBookedTickets = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosPublic.get(`/bookings/user/${user.email}`);
        setBookings(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching bookings:", error);
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user.email, axiosPublic]);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  const BookingCard = ({ booking }) => {
    const [countdown, setCountdown] = useState('');
    const isDeparturePassed = isPast(new Date(booking.departureDate));

    useEffect(() => {
      if (booking.status === 'rejected' || isDeparturePassed) return;

      const timer = setInterval(() => {
        const departure = new Date(booking.departureDate);
        if (isPast(departure)) {
          setCountdown("Passed");
          clearInterval(timer);
        } else {
          const duration = intervalToDuration({
            start: new Date(),
            end: departure
          });
          setCountdown(`${duration.days || 0}d ${duration.hours || 0}h ${duration.minutes || 0}m`);
        }
      }, 1000);

      return () => clearInterval(timer);
    }, [booking]);

    const statusColors = {
      'pending': 'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400',
      'accepted': 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400',
      'rejected': 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400',
      'paid': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400',
    };

    return (
      <motion.div
        layout
        className="glass rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
      >
        <div className="relative h-40">
          <img src={booking.image} alt={booking.ticketTitle} className="w-full h-full object-cover" />
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[booking.status]}`}>
            {booking.status}
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-bold text-slate-900 dark:text-white truncate mb-2">{booking.ticketTitle}</h3>

          <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
            <MapPin size={12} /> {booking.from} → {booking.to}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
            <div>
              <p className="text-slate-400 mb-1">Seats</p>
              <p className="font-bold dark:text-white">{booking.quantity} Units</p>
            </div>
            <div>
              <p className="text-slate-400 mb-1">Total</p>
              <p className="font-bold text-primary-600">${booking.totalPrice}</p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Departure</span>
              <span className="text-xs font-semibold dark:text-slate-300">{format(new Date(booking.departureDate), 'MMM d, yyyy')}</span>
            </div>
            {booking.status !== 'rejected' && (
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-slate-400 uppercase font-bold">Countdown</span>
                <span className={`text-xs font-bold ${isDeparturePassed ? 'text-red-500' : 'text-primary-600'}`}>
                  {isDeparturePassed ? 'Departure Passed' : countdown}
                </span>
              </div>
            )}
          </div>

          {booking.status === 'accepted' && !isDeparturePassed && (
            <Link
              to={`/dashboard/payment/${booking._id}`}
              className="mt-4 w-full btn btn-primary py-2 flex items-center justify-center gap-2 text-sm"
            >
              <CreditCard size={16} /> Pay Now
            </Link>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">My Booked Tickets</h1>
        <p className="text-slate-500">Track and manage your travel bookings.</p>
      </div>

      {bookings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookings.map(booking => (
            <BookingCard key={booking._id} booking={booking} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass rounded-3xl">
          <p className="text-slate-400">You haven't booked any tickets yet.</p>
          <Link to="/all-tickets" className="btn btn-primary mt-4 inline-block">Browse Tickets</Link>
        </div>
      )}
    </div>
  );
};

export default MyBookedTickets;
