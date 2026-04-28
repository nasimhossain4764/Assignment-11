import React, { useEffect, useState } from 'react';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { motion } from 'framer-motion';
import { Edit3, Trash2, MapPin, Calendar, Clock, Loader2, AlertCircle } from 'lucide-react';
import Swal from 'sweetalert2';

const MyAddedTickets = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyTickets = async () => {
    try {
      const res = await axiosPublic.get(`/tickets/vendor/${user.email}`);
      setTickets(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching vendor tickets:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTickets();
  }, [user.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#0ea5e9',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosPublic.delete(`/tickets/${id}`);
          if (res.data.deletedCount > 0) {
            Swal.fire('Deleted!', 'Your ticket has been deleted.', 'success');
            fetchMyTickets();
          }
        } catch (error) {
          Swal.fire('Error', 'Failed to delete ticket.', 'error');
        }
      }
    });
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  const statusStyles = {
    'pending': 'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400 border-amber-200 dark:border-amber-800',
    'approved': 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
    'rejected': 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400 border-red-200 dark:border-red-800',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">My Added Tickets</h1>
        <p className="text-slate-500">Manage all your travel schedules and track approval status.</p>
      </div>

      {tickets.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tickets.map(ticket => (
            <motion.div
              key={ticket._id}
              layout
              className="glass rounded-3xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48">
                <img src={ticket.image} alt={ticket.title} className="w-full h-full object-cover" />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${statusStyles[ticket.verificationStatus]}`}>
                  {ticket.verificationStatus}
                </div>
                {ticket.isAdvertised && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary-600 text-white shadow-lg">
                    Advertised
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate mb-2">{ticket.title}</h3>

                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <MapPin size={14} className="text-primary-500" />
                  <span>{ticket.from}</span>
                  <span className="text-slate-300">→</span>
                  <span>{ticket.to}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <Calendar size={16} /> {new Date(ticket.departureDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                    <Clock size={16} /> {ticket.departureTime}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 uppercase font-bold">Price</span>
                    <span className="text-xl font-black text-primary-600">${ticket.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      disabled={ticket.verificationStatus === 'rejected'}
                      className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white disabled:opacity-50 transition-all"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(ticket._id)}
                      disabled={ticket.verificationStatus === 'rejected'}
                      className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-red-500 hover:bg-red-500 hover:text-white disabled:opacity-50 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass rounded-3xl bg-slate-50 dark:bg-slate-900/50">
          <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="text-slate-400" size={32} />
          </div>
          <h3 className="text-xl font-bold dark:text-white">No tickets added yet</h3>
          <p className="text-slate-500 max-w-xs mx-auto mt-2">Start adding tickets to see them here.</p>
        </div>
      )}
    </div>
  );
};

export default MyAddedTickets;
