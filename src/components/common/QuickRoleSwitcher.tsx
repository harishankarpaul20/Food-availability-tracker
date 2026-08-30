import React, { useState } from 'react';
import { UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Shield, ChefHat, BellRing, UserCheck, Sparkles, ChevronDown, Check } from 'lucide-react';

export const QuickRoleSwitcher: React.FC = () => {
  const { currentUser, switchRole } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const demoRoles: {
    role: UserRole;
    name: string;
    room?: string;
    title: string;
    targetPath: string;
    icon: React.ElementType;
    badgeColor: string;
  }[] = [
    {
      role: 'GUEST',
      name: 'Aditya Sharma',
      room: '205',
      title: 'Guest (Room 205 - Executive)',
      targetPath: '/guest/menu',
      icon: UserCheck,
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      role: 'GUEST',
      name: 'Lord Alistair Sterling',
      room: '401',
      title: 'VIP Guest (Pres. Suite 401)',
      targetPath: '/guest/menu',
      icon: Sparkles,
      badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
    {
      role: 'KITCHEN_STAFF',
      name: 'Chef Rajesh Sharma',
      title: 'Executive Chef (Kitchen)',
      targetPath: '/kitchen/dashboard',
      icon: ChefHat,
      badgeColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    },
    {
      role: 'DELIVERY_STAFF',
      name: 'Rahul Verma',
      title: 'Room Service Delivery',
      targetPath: '/delivery',
      icon: BellRing,
      badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    },
    {
      role: 'HOTEL_ADMIN',
      name: 'Vikas Singhania',
      title: 'Hotel General Manager (Admin)',
      targetPath: '/admin/dashboard',
      icon: Shield,
      badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    },
  ];

  const handleSelectRole = (item: (typeof demoRoles)[0]) => {
    switchRole(item.role, item.room);
    setIsOpen(false);
    navigate(item.targetPath);
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-brand-200/80 dark:border-brand-900/60 bg-gradient-to-r from-brand-50 to-indigo-50/50 dark:from-slate-900 dark:to-brand-950 text-xs font-semibold text-brand-900 dark:text-brand-200 shadow-sm hover:shadow transition-all"
        title="Switch Demo Role"
      >
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
        </span>
        <span className="hidden sm:inline">Role:</span>
        <span className="font-bold text-brand-700 dark:text-brand-300 truncate max-w-[110px]">
          {currentUser.name.split(' ')[0]} ({currentUser.role === 'GUEST' ? `Rm ${currentUser.roomNumber || '205'}` : currentUser.role.replace('_', ' ')})
        </span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-50 p-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                1-Click Quick Demo Switcher
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Switch perspective to test the complete workflow.
              </p>
            </div>

            <div className="space-y-1 mt-1">
              {demoRoles.map((item, idx) => {
                const Icon = item.icon;
                const isCurrent =
                  currentUser.role === item.role &&
                  (!item.room || currentUser.roomNumber === item.room);

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectRole(item)}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-left transition-all ${
                      isCurrent
                        ? 'bg-brand-50/80 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`p-2 rounded-lg border shrink-0 ${item.badgeColor}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>

                    {isCurrent && <Check className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
