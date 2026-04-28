import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useAxiosPublic from '../hooks/useAxiosPublic';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar, Clock, MapPin, Bus, Train, Plane, Anchor,
  ShieldCheck, Star, Users, ArrowRight, Loader2, X
} from 'lucide-react';
import { format, isPast, intervalToDuration } from 'date-fns';
import { toast } from 'react-hot-toast';

const TicketDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingQuantity, setBookingQuantity] = useState(1);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await axiosPublic.get(`/tickets/${id}`);
        setTicket(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching ticket details:", error);
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id, axiosPublic]);

  useEffect(() => {
    if (!ticket) return;

    const timer = setInterval(() => {
      const departure = new Date(ticket.departureDate);
      if (isPast(departure)) {
        setCountdown("Departure passed");
        clearInterval(timer);
      } else {
        const duration = intervalToDuration({
          start: new Date(),
          end: departure
        });
        setCountdown(`${duration.days || 0}d ${duration.hours || 0}h ${duration.minutes || 0}m ${duration.seconds || 0}s`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [ticket]);

  const handleBooking = async (e) => {
    e.preventDefault();

    if (bookingQuantity > ticket.quantity) {
      toast.error("Booking quantity exceeds available seats!");
      return;
    }

    const bookingData = {
      userEmail: user.email,
      userName: user.displayName,
      ticketId: ticket._id,
      ticketTitle: ticket.title,
      image: ticket.image,
      quantity: bookingQuantity,
      totalPrice: ticket.price * bookingQuantity,
      from: ticket.from,
      to: ticket.to,
      departureDate: ticket.departureDate,
      departureTime: ticket.departureTime,
      vendorEmail: ticket.vendorEmail,
      status: 'pending'
    };

    try {
      const res = await axiosPublic.post('/bookings', bookingData);
      if (res.data.insertedId) {
        toast.success("Booking request sent successfully!");
        setIsModalOpen(false);
        navigate('/dashboard/my-booked-tickets');
      }
    } catch (error) {
      toast.error("Failed to place booking. Please try again.");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  if (!ticket) return <div className="text-center py-20">Ticket not found</div>;

  const transportIcons = {
    'Bus': <Bus size={24} />,
    'Train': <Train size={24} />,
    'Launch': <Anchor size={24} />,
    'Plane': <Plane size={24} />,
  };

  const isDeparturePassed = isPast(new Date(ticket.departureDate));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left side: Image & Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
            <img src={ticket.image} alt={ticket.title} className="w-full h-full object-cover" />
            <div className="absolute top-6 left-6 bg-white/90 dark:bg-slate-900/90 py-2 px-4 rounded-full flex items-center gap-2 font-bold text-primary-600">
              {transportIcons[ticket.transportType]} {ticket.transportType}
            </div>
          </div>
        </motion.div>

        {/* Right side: Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div>
            <div className="flex items-center gap-2 text-primary-600 font-bold mb-2 uppercase tracking-widest text-sm">
              <Star size={16} className="fill-primary-600" /> Top Rated Operator
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              {ticket.title}
            </h1>
            <div className="flex items-center gap-4 mt-4 text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <MapPin size={18} className="text-primary-500" /> {ticket.from}
              </div>
              <ArrowRight size={18} />
              <div className="flex items-center gap-1">
                <MapPin size={18} className="text-rose-500" /> {ticket.to}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-2xl">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Departure Date</span>
              <div className="flex items-center gap-2 font-bold dark:text-white">
                <Calendar size={18} className="text-primary-500" />
                {format(new Date(ticket.departureDate), 'PPP')}
              </div>
            </div>
            <div className="glass p-4 rounded-2xl">
              <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Departure Time</span>
              <div className="flex items-center gap-2 font-bold dark:text-white">
                <Clock size={18} className="text-sky-500" />
                {ticket.departureTime}
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl bg-primary-600/5 border-primary-600/20">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Price per unit</span>
              <span className="text-3xl font-black text-primary-600">${ticket.price}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Available Seats</span>
              <span className={`text-xl font-bold ${ticket.quantity === 0 ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
                {ticket.quantity} Left
              </span>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase">Starts In</span>
                <span className={`font-mono text-lg font-bold ${isDeparturePassed ? 'text-red-500' : 'text-primary-600'}`}>
                  {countdown}
                </span>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                disabled={isDeparturePassed || ticket.quantity === 0}
                className="btn btn-primary w-full py-4 text-lg font-bold disabled:opacity-50 disabled:grayscale"
              >
                {isDeparturePassed ? "Departure Passed" : ticket.quantity === 0 ? "Sold Out" : "Book Now"}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white">Included Perks</h4>
            <div className="flex flex-wrap gap-3">
              {ticket.perks?.map((perk, i) => (
                <div key={i} className="flex items-center gap-2 py-2 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium">
                  <ShieldCheck size={16} className="text-emerald-500" /> {perk}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            ></motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 w-full max-w-md p-8 rounded-3xl relative z-[70] shadow-2xl"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600"
              >
                <X size={24} />
              </button>

              <h3 className="text-2xl font-bold mb-2 dark:text-white">Confirm Booking</h3>
              <p className="text-slate-500 mb-8">Enter the quantity of tickets you want to book.</p>

              <form onSubmit={handleBooking} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Quantity</label>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setBookingQuantity(q => Math.max(1, q - 1))}
                      className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      readOnly
                      value={bookingQuantity}
                      className="flex-grow text-center text-xl font-bold bg-transparent outline-none dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setBookingQuantity(q => Math.min(ticket.quantity, q + 1))}
                      className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Max available: {ticket.quantity}</p>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl flex justify-between items-center">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Total Price</span>
                  <span className="text-2xl font-black text-primary-600">${ticket.price * bookingQuantity}</span>
                </div>

                <button type="submit" className="btn btn-primary w-full py-4 text-lg font-bold">
                  Confirm & Book
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TicketDetails;
