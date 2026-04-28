import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { CreditCard, Calendar, Hash, DollarSign, Loader2, Search } from 'lucide-react';
import { format } from 'date-fns';

const TransactionHistory = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();

  const { data: payments = [], isLoading } = useQuery({
    queryKey: ['userTransactions', user?.email],
    queryFn: async () => {
      const res = await axiosPublic.get(`/payments/user/${user.email}`);
      return res.data;
    }
  });

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Transaction History</h1>
        <p className="text-slate-500">A detailed record of all your successful ticket purchases.</p>
      </div>

      <div className="glass overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Item Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {payments.length > 0 ? (
                payments.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">
                        #{p.transactionId.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary-600/10 rounded-lg text-primary-600">
                          <CreditCard size={16} />
                        </div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{p.ticketTitle}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-black text-emerald-600 flex items-center gap-1">
                        <DollarSign size={14} /> {p.amount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold dark:text-slate-300">{format(new Date(p.paymentDate), 'PPP')}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">{format(new Date(p.paymentDate), 'p')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20">
                        Success
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <div className="bg-slate-50 dark:bg-slate-900/50 inline-block p-4 rounded-full mb-4">
                      <Search className="text-slate-400" size={32} />
                    </div>
                    <h3 className="text-lg font-bold dark:text-white">No transactions found</h3>
                    <p className="text-slate-500 text-sm">Secure your first flight or bus travel now!</p>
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

export default TransactionHistory;
