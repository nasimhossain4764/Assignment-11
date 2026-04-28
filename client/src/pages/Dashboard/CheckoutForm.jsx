import React, { useEffect, useState } from 'react';
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import useAuth from "../../hooks/useAuth";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Loader2, CreditCard, ShieldCheck } from "lucide-react";

const CheckoutForm = ({ booking }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosPublic = useAxiosPublic();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [clientSecret, setClientSecret] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (booking?.totalPrice > 0) {
      axiosPublic.post('/create-payment-intent', { price: booking.totalPrice })
        .then(res => {
          setClientSecret(res.data.clientSecret);
        });
    }
  }, [booking, axiosPublic]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (card == null) return;

    setProcessing(true);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card,
    });

    if (error) {
      toast.error(error.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card: card,
          billing_details: {
            email: user?.email || 'anonymous',
            name: user?.displayName || 'anonymous',
          },
        },
      },
    );

    if (confirmError) {
      toast.error(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === 'succeeded') {
      const paymentInfo = {
        userEmail: user.email,
        userName: user.displayName,
        transactionId: paymentIntent.id,
        amount: booking.totalPrice,
        ticketTitle: booking.ticketTitle,
        ticketId: booking.ticketId,
        bookingId: booking._id,
        vendorEmail: booking.vendorEmail,
        paymentDate: new Date(),
        quantity: booking.quantity
      };

      const res = await axiosPublic.post('/payments', paymentInfo);
      if (res.data.insertResult) {
        toast.success("Payment successful! Happy Journey.");
        navigate('/dashboard/transactions');
      }
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="p-6 rounded-2xl border-2 border-slate-200 dark:border-slate-800 focus-within:border-primary-600 transition-all">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#1e293b',
                '::placeholder': {
                  color: '#94a3b8',
                },
              },
              invalid: {
                color: '#ef4444',
              },
            },
          }}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-bold uppercase">
          <ShieldCheck size={14} className="text-emerald-500" /> Secure Payment via Stripe
        </div>
        <button
          type="submit"
          disabled={!stripe || !clientSecret || processing}
          className="btn btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2"
        >
          {processing ? <Loader2 className="animate-spin" size={20} /> : <><CreditCard size={20} /> Confirm & Pay ${booking.totalPrice}</>}
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;
