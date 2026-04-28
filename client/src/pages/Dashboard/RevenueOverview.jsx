import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../hooks/useAuth';
import useAxiosPublic from '../../hooks/useAxiosPublic';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { DollarSign, Ticket, Package, TrendingUp, Loader2 } from 'lucide-react';

const RevenueOverview = () => {
  const { user } = useAuth();
  const axiosPublic = useAxiosPublic();

  const { data: stats, isLoading } = useQuery({
    queryKey: ['vendorStats', user?.email],
    queryFn: async () => {
      const res = await axiosPublic.get(`/revenue/vendor/${user.email}`);
      return res.data;
    }
  });

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="animate-spin text-primary-600" size={48} />
    </div>
  );

  const statCards = [
    {
      label: "Total Revenue",
      value: `$${stats.totalRevenue}`,
      icon: <DollarSign size={24} />,
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-950/20"
    },
    {
      label: "Tickets Sold",
      value: stats.totalTicketsSold,
      icon: <Ticket size={24} />,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      label: "Tickets Added",
      value: stats.totalTicketsAdded,
      icon: <Package size={24} />,
      color: "text-purple-600",
      bg: "bg-purple-50 dark:bg-purple-950/20"
    }
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Revenue Overview</h1>
        <p className="text-slate-500">Track your earnings and ticket performance at a glance.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl flex items-center gap-4">
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-black dark:text-white">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-3xl h-[450px] flex flex-col">
          <div className="flex items-center gap-2 mb-8">
            <TrendingUp className="text-primary-600" size={20} />
            <h4 className="font-bold text-slate-900 dark:text-white">Daily Revenue (Last 7 Days)</h4>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    backgroundColor: '#fff'
                  }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl h-[450px] flex flex-col">
          <div className="flex items-center gap-2 mb-8">
            <Package className="text-primary-600" size={20} />
            <h4 className="font-bold text-slate-900 dark:text-white">Sales Distribution</h4>
          </div>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '16px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    backgroundColor: '#fff'
                  }}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueOverview;
