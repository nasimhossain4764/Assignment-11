import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import { ShieldAlert, ShieldCheck, UserCog, Loader2, Mail, User } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ManageUsers = () => {
  const axiosPublic = useAxiosPublic();

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['adminUsers'],
    queryFn: async () => {
      const res = await axiosPublic.get('/users/all');
      return res.data;
    }
  });

  const handleRoleChange = async (id, role) => {
    try {
      const res = await axiosPublic.patch(`/users/role/${id}`, { role });
      if (res.data.modifiedCount > 0 || res.data._id) {
        toast.success(`User role updated to ${role}.`);
        refetch();
      }
    } catch (error) {
      toast.error("Failed to update role.");
    }
  };

  const handleFraudStatus = async (id, isFraud) => {
    try {
      const res = await axiosPublic.patch(`/users/fraud/${id}`, { isFraud });
      if (res.data.modifiedCount > 0 || res.data._id) {
        toast.success(isFraud ? "User marked as fraud." : "Fraud status removed.");
        refetch();
      }
    } catch (error) {
      toast.error("Failed to update fraud status.");
    }
  };

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Manage Users</h1>
        <p className="text-slate-500">Control user roles and monitor for fraudulent activity.</p>
      </div>

      <div className="glass overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Fraud Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {users.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center text-primary-600">
                        <User size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">{item.displayName || 'Anonymous'}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <Mail size={12} /> {item.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${item.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/20' :
                        item.role === 'vendor' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20' :
                          'bg-slate-100 text-slate-600 dark:bg-slate-800'
                      }`}>
                      {item.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.isFraud ? (
                      <span className="flex items-center gap-1 text-red-500 text-xs font-bold uppercase">
                        <ShieldAlert size={14} /> Fraud
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-emerald-500 text-xs font-bold uppercase">
                        <ShieldCheck size={14} /> Normal
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <div className="relative group">
                        <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 hover:bg-primary-600 hover:text-white transition-all">
                          <UserCog size={18} />
                        </button>
                        <div className="absolute right-0 bottom-full mb-2 hidden group-hover:block glass w-32 overflow-hidden shadow-2xl z-50">
                          {['admin', 'vendor', 'user'].map(role => (
                            <button
                              key={role}
                              onClick={() => handleRoleChange(item._id, role)}
                              className="w-full text-left px-4 py-2 text-xs font-bold uppercase text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-colors"
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => handleFraudStatus(item._id, !item.isFraud)}
                        className={`p-2 rounded-lg transition-all ${item.isFraud
                            ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white'
                            : 'bg-red-500/10 text-red-600 hover:bg-red-500 hover:text-white'
                          }`}
                        title={item.isFraud ? "Mark Normal" : "Mark Fraud"}
                      >
                        {item.isFraud ? <ShieldCheck size={18} /> : <ShieldAlert size={18} />}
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

export default ManageUsers;
