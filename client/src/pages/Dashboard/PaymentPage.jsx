import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import CheckoutForm from './CheckoutForm';
import { Loader2, CreditCard, Ticket, MapPin, Calendar, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

// Load Stripe outside of component to avoid recreation
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "pk_test_51O7cM6SGzN6T1aF2X4vL7M7G3Q1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u8v9w0x1y2z");

const PaymentPage = () => {
  const { id } = useParams();
  const axiosPublic = useAxiosPublic();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axiosPublic.get(`/bookings/${id}`);
        setBooking(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching booking for payment:", error);
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id, axiosPublic]);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  if (!booking) return <div className="text-center py-20">Booking not found.</div>;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2">Secure Checkout</h1>
        <p className="text-slate-500">Pay for your ticket to {booking.to} securely via Stripe.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Order Summary */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold dark:text-white border-b border-slate-200 dark:border-slate-800 pb-4">Order Summary</h3>

          <div className="flex items-center gap-4">
            <img src={booking.image} alt="" className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">{booking.ticketTitle}</h4>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <Ticket size={12} /> {booking.quantity} Units
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><MapPin size={16} /> Route</span>
              <span className="font-semibold dark:text-white">{booking.from} → {booking.to}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2"><Calendar size={16} /> Departure</span>
              <span className="font-semibold dark:text-white">{format(new Date(booking.departureDate), 'PPP')}</span>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <span className="text-lg font-bold text-slate-900 dark:text-white">Total Amount</span>
            <span className="text-3xl font-black text-primary-600 flex items-center gap-1">
              <DollarSign size={24} /> {booking.totalPrice}
            </span>
          </div>
        </div>

        {/* Payment Form */}
        <div className="glass p-8 rounded-3xl bg-white/40 dark:bg-slate-900/40">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-primary-600 text-white rounded-xl flex items-center justify-center">
              <CreditCard size={20} />
            </div>
            <h3 className="text-xl font-bold dark:text-white">Card Information</h3>
          </div>

          <Elements stripe={stripePromise}>
            <CheckoutForm booking={booking} />
          </Elements>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
