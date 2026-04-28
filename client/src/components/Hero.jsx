import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Bus } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1]">
              Your Next <span className="text-primary-600">Journey</span> Starts Here.
            </h1>
            <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
              Book tickets for Bus, Train, Launch, and Flights across Bangladesh with the most reliable platform. Easy booking, instant confirmation.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="btn btn-primary py-4 px-8 text-lg shadow-xl shadow-primary-600/20">
                Explore Tickets
              </button>
              <button className="btn btn-secondary py-4 px-8 text-lg">
                Learn More
              </button>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white dark:border-slate-900 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                Joined by <span className="text-slate-900 dark:text-white font-bold">10k+</span> travelers this month
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Search Card Overlay */}
            <div className="glass p-8 rounded-3xl relative z-20">
              <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                <Search className="text-primary-600" size={24} /> Search Tickets
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">From</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" size={16} />
                      <input type="text" placeholder="Departure" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase">To</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-500" size={16} />
                      <input type="text" placeholder="Destination" className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Travel Type</label>
                  <div className="relative">
                    <Bus className="absolute left-3 top-1/2 -translate-y-1/2 text-sky-500" size={16} />
                    <select className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary-500 outline-none transition-all text-sm appearance-none cursor-pointer">
                      <option>Bus</option>
                      <option>Train</option>
                      <option>Launch</option>
                      <option>Plane</option>
                    </select>
                  </div>
                </div>
                <button className="btn btn-primary w-full py-4 text-lg font-bold flex items-center justify-center gap-2">
                  <Search size={20} /> Find Tickets
                </button>
              </div>
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 glass rounded-full flex flex-col items-center justify-center -z-0"
            >
              <span className="text-3xl font-black text-primary-600">30%</span>
              <span className="text-xs font-bold text-slate-500">Discount Now</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
