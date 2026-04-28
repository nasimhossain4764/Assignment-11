import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, Mail, Phone, Share2, MessageCircle, AtSign, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Logo & Vision */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary-600 p-2 rounded-lg text-white">
                <Bus size={24} />
              </div>
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                TicketBari
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              Discover and book your next journey effortlessly. We provide tickets for Bus, Train, Launch, and Flights with the best prices and security.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300">
                <Share2 size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300">
                <AtSign size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white transition-all duration-300">
                <Globe size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">Home</Link></li>
              <li><Link to="/all-tickets" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">All Tickets</Link></li>
              <li><Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="text-primary-600 shrink-0" size={20} />
                <span className="text-slate-600 dark:text-slate-400">support@ticketbari.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-primary-600 shrink-0" size={20} />
                <span className="text-slate-600 dark:text-slate-400">+880 1700 000000</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Payment Methods */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-6">Payment Methods</h3>
            <div className="flex flex-wrap gap-4">
              <img src="https://i.ibb.co/6NKW9mS/payment-gateways.png" alt="Stripe, Visa, Mastercard" className="h-10 opacity-80" />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            © 2025 TicketBari. All rights reserved. Built with ❤️ for travelers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
