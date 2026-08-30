import React from 'react';
import { NavLink } from 'react-router-dom';
import { Monogram } from '../brand/Monogram';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  UtensilsCrossed,
  Sparkles,
  ShoppingBag,
  Heart,
  Bell,
  User as UserIcon,
  ChefHat,
  ListOrdered,
  Layers,
  Package,
  Trash2,
  Calendar,
  LayoutDashboard,
  DoorOpen,
  Users,
  Percent,
  Star,
  FileText,
  BarChart3,
  Settings as SettingsIcon,
  Bike,
  QrCode,
  X,
} from 'lucide-react';

interface SidebarProps {
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onClose }) => {
  const { role, currentUser } = useAuth();

  // Guest Nav Items
  const guestNav = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Food Menu', path: '/guest/menu', icon: UtensilsCrossed },
    { label: 'What to Order?', path: '/guest/what-to-order', icon: Sparkles, highlight: true },
    { label: 'My Orders', path: '/guest/orders', icon: ShoppingBag },
    { label: 'Favorites', path: '/guest/favorites', icon: Heart },
    { label: 'Notifications', path: '/guest/notifications', icon: Bell },
    { label: 'Guest Profile', path: '/guest/profile', icon: UserIcon },
    { label: 'Scan Room QR', path: '/scan-room-qr', icon: QrCode },
  ];

  // Kitchen Staff Nav Items
  const kitchenNav = [
    { label: 'Dashboard', path: '/kitchen/dashboard', icon: LayoutDashboard },
    { label: 'Live Orders', path: '/kitchen/orders', icon: ListOrdered },
    { label: 'Kitchen Queue', path: '/kitchen/queue', icon: ChefHat },
    { label: 'Food Availability', path: '/kitchen/availability', icon: UtensilsCrossed, highlight: true },
    { label: 'Inventory & Batches', path: '/kitchen/inventory', icon: Package },
    { label: 'Food Wastage', path: '/kitchen/wastage', icon: Trash2 },
    { label: 'Meal Schedules', path: '/kitchen/schedule', icon: Calendar },
  ];

  // Delivery Staff Nav Items
  const deliveryNav = [
    { label: 'Active Deliveries', path: '/delivery', icon: Bike, highlight: true },
    { label: 'My Orders History', path: '/guest/orders', icon: ShoppingBag },
  ];

  // Admin Nav Items
  const adminNav = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Food Management', path: '/admin/foods', icon: UtensilsCrossed },
    { label: 'Categories', path: '/admin/categories', icon: Layers },
    { label: 'Hotel Orders', path: '/admin/orders', icon: ListOrdered },
    { label: 'Room Management', path: '/admin/rooms', icon: DoorOpen },
    { label: 'Staff & Users', path: '/admin/users', icon: Users },
    { label: 'Coupons & Discounts', path: '/admin/discounts', icon: Percent },
    { label: 'Customer Reviews', path: '/admin/reviews', icon: Star },
    { label: 'Food Wastage Log', path: '/admin/wastage', icon: Trash2 },
    { label: 'Analytics & Trends', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Business Reports', path: '/admin/reports', icon: FileText },
    { label: 'System Settings', path: '/admin/settings', icon: SettingsIcon },
  ];

  let currentNavItems = guestNav;
  let panelTitle = 'Guest Room Dining';
  let badgeColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300';

  if (role === 'KITCHEN_STAFF') {
    currentNavItems = kitchenNav;
    panelTitle = 'SHFA — Kitchen';
    badgeColor = 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300';
  } else if (role === 'DELIVERY_STAFF') {
    currentNavItems = deliveryNav;
    panelTitle = 'SHFA — Room Service';
    badgeColor = 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300';
  } else if (role === 'HOTEL_ADMIN' || role === 'MANAGER') {
    currentNavItems = adminNav;
    panelTitle = 'SHFA — Administration';
    badgeColor = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300';
  }

  return (
    <aside className="w-64 h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800/80 shrink-0 select-none">
      {/* SIDEBAR HEADER WITH MONOGRAM */}
      <div className="p-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Monogram size="sm" variant="brand" />
          <div>
            <h2 className="font-serif font-bold text-sm tracking-tight text-slate-900 dark:text-white leading-tight">
              {panelTitle}
            </h2>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              Smart Hotel Food Availability
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* USER PROFILE SNIPPET */}
      <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-950/30">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-indigo-500 text-white font-bold text-xs flex items-center justify-center shadow-sm">
            {currentUser.name.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {currentUser.name}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {role === 'GUEST' ? `Room ${currentUser.roomNumber || '205'}` : currentUser.role.replace('_', ' ')}
            </p>
          </div>
        </div>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar">
        {currentNavItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={idx}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                    : item.highlight
                    ? 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-950/60 font-bold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* FOOTER SHORTCUT */}
      <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="p-3 rounded-xl bg-gradient-to-br from-slate-50 to-brand-50/40 dark:from-slate-800/40 dark:to-brand-950/30 border border-slate-200/60 dark:border-slate-800/60 text-center">
          <p className="text-[11px] font-bold text-slate-900 dark:text-slate-200">
            Room Dining 24/7
          </p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            Dial Ext. 104 from your room
          </p>
        </div>
      </div>
    </aside>
  );
};
