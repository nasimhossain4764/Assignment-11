import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { Check, X, Loader2, User, Mail, Ticket, DollarSign } from 'lucide-react';
import { toast } from 'react-hot-toast';

const RequestedBookings = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await axiosPublic.get(`/bookings/vendor/${user.email}`);
      setBookings(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user.email]);

  const handleAction = async (id, status) => {
    try {
      const res = await axiosPublic.patch(`/bookings/status/${id}`, { status });
      if (res.data.modifiedCount > 0 || res.data._id) {
        toast.success(`Booking ${status} successfully!`);
        fetchBookings();
      }
    } catch (error) {
      toast.error("Failed to update booking status.");
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Requested Bookings</h1>
        <p className="text-slate-500">Manage booking requests from users for your tickets.</p>
      </div>

      <div className="glass overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User Info</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ticket Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Quantity</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Total Price</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {bookings.length > 0 ? (
                bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1">
                          <User size={14} className="text-primary-500" /> {booking.userName}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail size={12} /> {booking.userEmail}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={booking.image} alt={booking.ticketTitle} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="text-sm font-semibold dark:text-white flex items-center gap-1">
                          <Ticket size={14} className="text-primary-500" /> {booking.ticketTitle}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold dark:text-white">{booking.quantity}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-primary-600 flex items-center gap-1">
                        <DollarSign size={14} /> {booking.totalPrice}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${booking.status === 'pending' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/20' :
                          booking.status === 'accepted' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20' :
                            booking.status === 'rejected' ? 'bg-red-100 text-red-600 dark:bg-red-900/20' :
                              'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20'
                        }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {booking.status === 'pending' ? (
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleAction(booking._id, 'accepted')}
                            className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all"
                            title="Accept"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => handleAction(booking._id, 'rejected')}
                            className="p-2 rounded-lg bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white transition-all"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 font-medium italic">Processed</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-slate-500">
                    No booking requests found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RequestedBookings;
