import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Monogram } from '../brand/Monogram';
import { QuickRoleSwitcher } from './QuickRoleSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useSettings } from '../../context/SettingsContext';
import {
  ShoppingBag,
  Bell,
  Search,
  Menu as MenuIcon,
  X,
  DoorOpen,
  ChefHat,
  Shield,
  Clock,
  QrCode,
  LogOut,
  ChevronRight,
} from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu?: () => void;
  showSidebarToggle?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu, showSidebarToggle = false }) => {
  const { itemCount, setIsCartDrawerOpen } = useCart();
  const { currentUser, role, currentRoomNumber } = useAuth();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  const isGuestOrPublic = role === 'GUEST' || !role;

  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md transition-colors">
      {/* KITCHEN OPERATIONAL BANNER (If Kitchen Closed or Orders Paused) */}
      {(!settings.isKitchenOpenManual || !settings.isAcceptingOrders) && (
        <div className="bg-amber-500 text-slate-950 px-4 py-1.5 text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-inner">
          <Clock className="w-3.5 h-3.5" />
          <span>
            {settings.pausedOrdersMessage || 'Kitchen is currently closed. Browsing is enabled; orders will open soon.'}
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* LEFT: Logo & Sidebar Toggle */}
          <div className="flex items-center gap-3">
            {showSidebarToggle && (
              <button
                onClick={onOpenMobileMenu}
                className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Open Sidebar Menu"
              >
                <MenuIcon className="w-5 h-5" />
              </button>
            )}

            <Link to="/" className="flex items-center gap-3 group">
              <Monogram size="sm" variant="brand" />
              <div className="hidden sm:flex flex-col">
                <span className="font-serif font-bold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  Smart Hotel Food Availability
                </span>
                <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 -mt-0.5 tracking-wider uppercase">
                  {role === 'KITCHEN_STAFF' ? 'Kitchen Portal' : role === 'HOTEL_ADMIN' ? 'Administration' : role === 'DELIVERY_STAFF' ? 'Room Service' : 'Guest Room Dining'}
                </span>
              </div>
            </Link>
          </div>

          {/* CENTER: Quick Nav Links (For Guest View) */}
          {isGuestOrPublic && (
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/guest/menu"
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  location.pathname === '/guest/menu'
                    ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                Food Menu
              </Link>
              <Link
                to="/guest/what-to-order"
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  location.pathname === '/guest/what-to-order'
                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                }`}
              >
                <span>What to Order?</span>
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                </span>
              </Link>
              <Link
                to="/guest/orders"
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  location.pathname.startsWith('/guest/orders')
                    ? 'bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-300'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                My Orders
              </Link>
              <Link
                to="/scan-room-qr"
                className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-900 flex items-center gap-1 transition-all"
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>Scan QR</span>
              </Link>
            </nav>
          )}

          {/* RIGHT: Actions, Quick Switcher, Notifications, Room Badge & Cart */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Quick 1-Click Role Switcher */}
            <QuickRoleSwitcher />

            {/* Room Badge for Guest */}
            {isGuestOrPublic && (
              <button
                onClick={() => navigate('/scan-room-qr')}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-300 transition-all"
                title="Change Active Hotel Room"
              >
                <DoorOpen className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
                <span>Room {currentRoomNumber || '205'}</span>
              </button>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Notifications Popover Trigger */}
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors relative"
                aria-label="View Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {isNotifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsNotifOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">Notifications</span>
                        {unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-md bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-[10px] font-bold">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-[11px] text-brand-600 dark:text-brand-400 hover:underline font-medium"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-xs text-slate-500">You're all caught up!</div>
                      ) : (
                        notifications.slice(0, 6).map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => {
                              markAsRead(notif.id);
                              if (notif.link) {
                                navigate(notif.link);
                                setIsNotifOpen(false);
                              }
                            }}
                            className={`p-3 text-left transition-colors cursor-pointer ${
                              notif.read
                                ? 'bg-white dark:bg-slate-900 opacity-75'
                                : 'bg-brand-50/40 dark:bg-brand-950/30 hover:bg-brand-50/80 dark:hover:bg-brand-950/60'
                            }`}
                          >
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                              {notif.title}
                            </p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                              {notif.message}
                            </p>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="p-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-center">
                      <Link
                        to="/guest/notifications"
                        onClick={() => setIsNotifOpen(false)}
                        className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                      >
                        View All Notifications &rarr;
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Cart Button (Always visible on guest/public) */}
            {isGuestOrPublic && (
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="px-1.5 py-0.2 rounded-full bg-white/25 text-[11px] font-extrabold">
                  {itemCount}
                </span>
              </button>
            )}

            {/* Mobile Nav Toggle */}
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE FLYOUT NAVIGATION */}
      {isMobileNavOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-2 animate-in slide-in-from-top-2 duration-150 shadow-xl">
          <Link
            to="/guest/menu"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <span>Food Menu & Availability</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </Link>
          <Link
            to="/guest/what-to-order"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl text-sm font-bold text-amber-600 dark:text-amber-400 bg-amber-50/60 dark:bg-amber-950/30"
          >
            <span>What to Order? (Bulk Selector)</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            to="/guest/orders"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <span>My Orders & Live Tracking</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </Link>
          <Link
            to="/guest/favorites"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <span>My Favorites</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </Link>
          <Link
            to="/scan-room-qr"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
          >
            <span>Scan Room QR Code</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </Link>
        </div>
      )}
    </header>
  );
};
