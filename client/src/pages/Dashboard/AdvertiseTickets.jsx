import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { Megaphone, MegaphoneOff, Loader2, MapPin, DollarSign, User } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AdvertiseTickets = () => {
  const axiosPublic = useAxiosPublic();

  const { data: tickets = [], isLoading, refetch } = useQuery({
    queryKey: ['approvedTickets'],
    queryFn: async () => {
      const res = await axiosPublic.get('/tickets/all');
      return res.data.filter(t => t.verificationStatus === 'approved');
    }
  });

  const handleAdvertiseToggle = async (id, currentStatus) => {
    try {
      const res = await axiosPublic.patch(`/tickets/advertise/${id}`, { isAdvertised: !currentStatus });
      toast.success(!currentStatus ? "Ticket advertised!" : "Removed from advertisements.");
      refetch();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update advertisement status.");
    }
  };

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  const advertisedCount = tickets.filter(t => t.isAdvertised).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Advertise Tickets</h1>
          <p className="text-slate-500">Feature up to 6 approved tickets on the homepage hero section.</p>
        </div>
        <div className="glass px-6 py-3 rounded-2xl border-primary-600/20 bg-primary-600/5">
          <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Slots Used</span>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden w-24">
              <div
                className={`h-full transition-all duration-500 ${advertisedCount >= 6 ? 'bg-red-500' : 'bg-primary-600'}`}
                style={{ width: `${(advertisedCount / 6) * 100}%` }}
              ></div>
            </div>
            <span className="font-black text-primary-600">{advertisedCount}/6</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tickets.map((ticket) => (
          <div key={ticket._id} className={`glass rounded-3xl overflow-hidden border-2 transition-all duration-300 ${ticket.isAdvertised ? 'border-primary-600/50 shadow-2xl shadow-primary-600/10' : 'border-transparent'}`}>
            <div className="relative h-40">
              <img src={ticket.image} alt="" className="w-full h-full object-cover" />
              {ticket.isAdvertised && (
                <div className="absolute top-4 right-4 bg-primary-600 text-white p-2 rounded-xl shadow-lg animate-pulse">
                  <Megaphone size={16} />
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="font-bold text-slate-900 dark:text-white truncate mb-1">{ticket.title}</h3>
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                <MapPin size={12} className="text-primary-500" /> {ticket.from} → {ticket.to}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Price</p>
                  <p className="text-lg font-black text-primary-600">${ticket.price}</p>
                </div>
                <button
                  onClick={() => handleAdvertiseToggle(ticket._id, ticket.isAdvertised)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${ticket.isAdvertised
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/30'
                    }`}
                >
                  {ticket.isAdvertised ? <><MegaphoneOff size={14} /> Stop</> : <><Megaphone size={14} /> Feature</>}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvertiseTickets;
