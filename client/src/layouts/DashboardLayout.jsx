import React, { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  User, BookOpen, CreditCard, PlusCircle, List,
  ClipboardList, PieChart, Users, Ticket,
  Megaphone, LogOut, Menu, X, Home, ArrowLeft,
  ShieldAlert
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';

const DashboardLayout = () => {
  const { logout } = useAuth();
  const [role, isLoading, isFraud] = useRole();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const menuItems = {
    user: [
      { icon: <User size={20} />, label: "My Profile", path: "/dashboard/profile" },
      { icon: <BookOpen size={20} />, label: "My Booked Tickets", path: "/dashboard/my-booked-tickets" },
      { icon: <CreditCard size={20} />, label: "Transaction History", path: "/dashboard/transactions" },
    ],
    vendor: isFraud ? [
      { icon: <User size={20} />, label: "Vendor Profile", path: "/dashboard/profile" },
    ] : [
      { icon: <User size={20} />, label: "Vendor Profile", path: "/dashboard/profile" },
      { icon: <PlusCircle size={20} />, label: "Add Ticket", path: "/dashboard/add-ticket" },
      { icon: <List size={20} />, label: "My Added Tickets", path: "/dashboard/my-added-tickets" },
      { icon: <ClipboardList size={20} />, label: "Requested Bookings", path: "/dashboard/requested-bookings" },
      { icon: <PieChart size={20} />, label: "Revenue Overview", path: "/dashboard/revenue" },
    ],
    admin: [
      { icon: <User size={20} />, label: "Admin Profile", path: "/dashboard/profile" },
      { icon: <Ticket size={20} />, label: "Manage Tickets", path: "/dashboard/manage-tickets" },
      { icon: <Users size={20} />, label: "Manage Users", path: "/dashboard/manage-users" },
      { icon: <Megaphone size={20} />, label: "Advertise Tickets", path: "/dashboard/advertise-tickets" },
    ]
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 glass border-r border-slate-200 dark:border-slate-800 transition-transform duration-300 transform md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary-600 p-2 rounded-lg text-white">
                <PlusCircle size={20} />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-sky-500 bg-clip-text text-transparent">
                TicketBari
              </span>
            </Link>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
            <div className="mb-4">
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-2">Main Menu</p>
              {menuItems[role]?.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                      ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary-600'
                    }`
                  }
                >
                  {item.icon}
                  <span className="font-semibold text-sm">{item.label}</span>
                </NavLink>
              ))}
            </div>

            {isFraud && (
              <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-xl flex items-center gap-3 text-red-600">
                <ShieldAlert size={20} />
                <span className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-500">Fraud Account Restricted</span>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">
                <Home size={20} /> <span className="font-semibold text-sm">Return Home</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/10 rounded-xl transition-colors mt-auto"
              >
                <LogOut size={20} /> <span className="font-semibold text-sm">Logout</span>
              </button>
            </div>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col md:ml-72 transition-all duration-300`}>
        {/* Dashboard Header */}
        <header className="h-20 glass border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-40">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 -ml-2 text-slate-600 md:hidden"
          >
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <div className="flex flex-col items-end mr-2">
              <span className="text-sm font-bold dark:text-white uppercase tracking-wider">{role} Dashboard</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center text-primary-600">
              <User size={20} />
            </div>
          </div>
        </header>

        <div className="p-8 flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
