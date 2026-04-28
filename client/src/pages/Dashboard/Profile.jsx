import React from 'react';
import useAuth from '../../hooks/useAuth';
import useRole from '../../hooks/useRole';
import { motion } from 'framer-motion';
import { User, Mail, Shield, BadgeCheck, Phone, MapPin, Calendar } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [role, isLoading] = useRole();

  if (isLoading) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl overflow-hidden"
      >
        {/* Profile Header */}
        <div className="relative h-48 bg-gradient-to-r from-primary-600 to-sky-500">
          <div className="absolute -bottom-16 left-8 flex items-end gap-6">
            <div className="relative">
              <img
                src={user?.photoURL || "https://i.ibb.co/5GzXkwq/user.png"}
                alt={user?.displayName}
                className="w-40 h-40 rounded-3xl border-8 border-white dark:border-slate-900 object-cover shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-xl text-white shadow-lg">
                <BadgeCheck size={20} />
              </div>
            </div>
            <div className="pb-4">
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">{user?.displayName}</h2>
              <span className="inline-block py-1 px-3 rounded-lg bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 text-xs font-bold uppercase tracking-wider mt-1">
                {role}
              </span>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="pt-24 p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-4 border-l-4 border-primary-600">Personal Information</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="p-3 bg-primary-600/10 rounded-xl text-primary-600">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Email Address</p>
                  <p className="font-semibold dark:text-white">{user?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="p-3 bg-sky-600/10 rounded-xl text-sky-600">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Phone Number</p>
                  <p className="font-semibold dark:text-white">Not Provided</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-4 border-l-4 border-primary-600">Account Security</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="p-3 bg-amber-600/10 rounded-xl text-amber-600">
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Role Level</p>
                  <p className="font-semibold dark:text-white text-capitalize">{role}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="p-3 bg-purple-600/10 rounded-xl text-purple-600">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Member Since</p>
                  <p className="font-semibold dark:text-white">
                    {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-700 flex justify-end">
          <button className="btn btn-primary">Edit Profile</button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
