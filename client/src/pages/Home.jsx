import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import useAxiosPublic from '../hooks/useAxiosPublic';
import TicketCard from '../components/TicketCard';
import { motion } from 'framer-motion';
import { Shield, Clock, Map, Zap, Star } from 'lucide-react';

const Home = () => {
  const axiosPublic = useAxiosPublic();
  const [advertised, setAdvertised] = useState([]);
  const [latest, setLatest] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [advRes, latRes] = await Promise.all([
          axiosPublic.get('/tickets/advertised'),
          axiosPublic.get('/tickets/latest')
        ]);
        setAdvertised(advRes.data);
        setLatest(latRes.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching home data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, [axiosPublic]);

  const SectionTitle = ({ title, subtitle }) => (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">{title}</h2>
      <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );

  return (
    <div className="pb-20">
      <Hero />

      {/* Advertised Tickets */}
      {advertised.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Featured Offers"
            subtitle="Handpicked tickets with exceptional value and comfort. Book before they are gone!"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {advertised.map(ticket => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why Choose TicketBari?"
            subtitle="We provide the best travel experience with security and ease."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Shield className="text-emerald-500" />, title: "Secure Payment", desc: "Your transactions are protected by world-class encryption." },
              { icon: <Clock className="text-blue-500" />, title: "Real-time Booking", desc: "Instant confirmation for all your travel needs." },
              { icon: <Map className="text-orange-500" />, title: "Wide Network", desc: "Access to thousands of routes across the country." },
              { icon: <Zap className="text-yellow-500" />, title: "Flash Deals", desc: "Get exclusive discounts on popular routes daily." }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="glass p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Tickets */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Latest Added Tickets"
          subtitle="Newly added routes and schedules for your convenience."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {latest.length > 0 ? (
            latest.map(ticket => (
              <TicketCard key={ticket._id} ticket={ticket} />
            ))
          ) : (
            <div className="col-span-full text-center py-10 text-slate-400">
              No tickets available at the moment.
            </div>
          )}
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-white max-w-xl">
            <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider mb-4">Routes</span>
            <h2 className="text-4xl font-bold mb-6">Popular Travel Destinations</h2>
            <p className="text-primary-50 leading-relaxed text-lg">
              We cover the most popular routes including Dhaka to Chittagong, Sylhet, Cox's Bazar and more. Enjoy a comfortable journey with premium operators.
            </p>
            <div className="mt-8 flex gap-4">
              <div className="flex items-center gap-2">
                <Star className="text-yellow-400 fill-yellow-400" size={20} />
                <span className="font-bold">4.9/5</span>
                <span className="text-primary-100">User Rating</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            {['Cox\'s Bazar', 'Sylhet', 'Chittagong', 'Rajshahi'].map((dest, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl text-white font-bold hover:bg-white hover:text-primary-600 transition-all cursor-pointer">
                {dest}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
