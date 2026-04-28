import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { Check, X, Trash2, Loader2, MapPin, Ticket, User, DollarSign } from 'lucide-react';
import { toast } from 'react-hot-toast';
import Swal from 'sweetalert2';

const ManageTickets = () => {
  const axiosPublic = useAxiosPublic();

  const { data: tickets = [], isLoading, refetch } = useQuery({
    queryKey: ['adminTickets'],
    queryFn: async () => {
      const res = await axiosPublic.get('/tickets/all');
      return res.data;
    }
  });

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await axiosPublic.patch(`/tickets/status/${id}`, { status });
      if (res.data.modifiedCount > 0 || res.data._id) {
        toast.success(`Ticket ${status} successfully!`);
        refetch();
      }
    } catch (error) {
      toast.error("Failed to update status.");
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Delete Ticket?',
      text: "This action cannot be undone!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Yes, delete it!'
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await axiosPublic.delete(`/tickets/${id}`);
          if (res.data.deletedCount > 0) {
            toast.success("Ticket deleted.");
            refetch();
          }
        } catch (error) {
          toast.error("Delete failed.");
        }
      }
    });
  };

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Manage Tickets</h1>
        <p className="text-slate-500">Review, approve, or reject tickets submitted by vendors.</p>
      </div>

      <div className="glass overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ticket Info</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vendor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Price/Seat</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {tickets.map((ticket) => (
                <tr key={ticket._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={ticket.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{ticket.title}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin size={12} /> {ticket.from} - {ticket.to}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold dark:text-white flex items-center gap-1">
                        <User size={14} className="text-slate-400" /> {ticket.vendorName}
                      </span>
                      <span className="text-xs text-slate-400">{ticket.vendorEmail}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-primary-600 flex items-center gap-1">
                        <DollarSign size={14} /> {ticket.price}
                      </span>
                      <span className="text-xs text-slate-400">{ticket.quantity} seats</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${ticket.verificationStatus === 'pending' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/20' :
                        ticket.verificationStatus === 'approved' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20' :
                          'bg-red-100 text-red-600 dark:bg-red-900/20'
                      }`}>
                      {ticket.verificationStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      {ticket.verificationStatus !== 'approved' && (
                        <button
                          onClick={() => handleStatusUpdate(ticket._id, 'approved')}
                          className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all"
                          title="Approve"
                        >
                          <Check size={18} />
                        </button>
                      )}
                      {ticket.verificationStatus !== 'rejected' && (
                        <button
                          onClick={() => handleStatusUpdate(ticket._id, 'rejected')}
                          className="p-2 rounded-lg bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white transition-all"
                          title="Reject"
                        >
                          <X size={18} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(ticket._id)}
                        className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-900 dark:hover:bg-white hover:text-white dark:hover:text-slate-900 transition-all"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageTickets;
