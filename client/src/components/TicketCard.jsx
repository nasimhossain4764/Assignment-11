import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Bus, Train, Plane, Anchor, Info } from 'lucide-react';

const TicketCard = ({ ticket }) => {
  const {
    _id, title, image, price, quantity, transportType, perks, from, to, departureDate
  } = ticket;

  const transportIcons = {
    'Bus': <Bus size={18} className="text-primary-600" />,
    'Train': <Train size={18} className="text-secondary-600" />,
    'Launch': <Anchor size={18} className="text-blue-600" />,
    'Plane': <Plane size={18} className="text-indigo-600" />,
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 py-1 px-3 rounded-full text-sm font-bold text-primary-600 shadow-lg">
          ${price}
        </div>
        <div className="absolute top-4 left-4 glass py-1 px-3 rounded-full text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1">
          {transportIcons[transportType] || <Bus size={14} />} {transportType}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate mb-2">{title}</h3>

        <div className="flex items-center gap-2 mb-4 text-slate-500 dark:text-slate-400 text-sm">
          <MapPin size={16} className="text-primary-500" />
          <span>{from}</span>
          <span className="text-slate-300">→</span>
          <span>{to}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {perks?.slice(0, 3).map((perk, i) => (
            <span key={i} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-slate-600 dark:text-slate-400">
              {perk}
            </span>
          ))}
          {perks?.length > 3 && <span className="text-[10px] font-bold text-slate-400">+{perks.length - 3} more</span>}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">Available Seats</span>
            <span className="text-lg font-bold text-slate-900 dark:text-white">{quantity}</span>
          </div>
          <Link
            to={`/ticket/${_id}`}
            className="btn btn-primary py-2 px-6 flex items-center gap-2"
          >
            See Details <Info size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default TicketCard;
