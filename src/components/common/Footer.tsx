import React from 'react';
import { Monogram } from '../brand/Monogram';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { Phone, Mail, MapPin, ShieldCheck, Clock, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings } = useSettings();

  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3">
            <Monogram size="md" variant="brand" showText showTagline />
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-xs">
              Live kitchen availability platform ensuring seamless, real-time room dining for discerning hotel guests.
            </p>
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold text-[11px] pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Certified 5-Star Food Hygiene & Standards</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Room Dining
            </h4>
            <ul className="space-y-1.5">
              <li>
                <Link to="/guest/menu" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Explore Today's Menu
                </Link>
              </li>
              <li>
                <Link to="/guest/what-to-order" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  What to Order? (Bulk Selector)
                </Link>
              </li>
              <li>
                <Link to="/guest/orders" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Order Tracking & History
                </Link>
              </li>
              <li>
                <Link to="/guest/favorites" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Saved Favorite Foods
                </Link>
              </li>
              <li>
                <Link to="/scan-room-qr" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Scan In-Room QR Code
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Staff & Management Portals */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Staff & Portals
            </h4>
            <ul className="space-y-1.5">
              <li>
                <Link to="/kitchen/dashboard" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Kitchen Live Dashboard
                </Link>
              </li>
              <li>
                <Link to="/kitchen/orders" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Chef Preparation Queue
                </Link>
              </li>
              <li>
                <Link to="/kitchen/availability" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Food Portions & Restock
                </Link>
              </li>
              <li>
                <Link to="/delivery" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Room Service Delivery Panel
                </Link>
              </li>
              <li>
                <Link to="/admin/dashboard" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Executive Admin Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Kitchen Operating Hours */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Kitchen Concierge
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
                <span>Operating Hours: 06:00 AM – 03:30 AM</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
                <span>Ext. 104 or {settings.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
                <span>{settings.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 mt-0.5 shrink-0" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 dark:text-slate-500 text-[11px]">
          <div>
            &copy; {new Date().getFullYear()} {settings.hotelName}. All Rights Reserved. Powered by <strong>SHFA (Smart Hotel Food Availability)</strong>.
          </div>
          <div className="flex items-center gap-4">
            <span>Instant Room Service</span>
            <span>•</span>
            <span>Real-time Portions</span>
            <span>•</span>
            <span>Smart Kitchen Flow</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
