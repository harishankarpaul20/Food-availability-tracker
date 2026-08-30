import React, { useState } from 'react';
import { Monogram } from '../../components/brand/Monogram';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../../context/NotificationContext';
import { UserRole } from '../../types';
import {
  UserCheck,
  ChefHat,
  BellRing,
  Shield,
  Sparkles,
  ArrowRight,
  Lock,
  Mail,
  DoorOpen,
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { switchRole } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [roomNumber, setRoomNumber] = useState('205');

  const demoAccounts: {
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
      title: 'Hotel Guest (Room 205)',
      targetPath: '/guest/menu',
      icon: UserCheck,
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    },
    {
      role: 'GUEST',
      name: 'Lord Alistair Sterling',
      room: '401',
      title: 'VIP Guest (Suite 401)',
      targetPath: '/guest/menu',
      icon: Sparkles,
      badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    },
    {
      role: 'KITCHEN_STAFF',
      name: 'Executive Chef Rajesh',
      title: 'Kitchen & Chef Portal',
      targetPath: '/kitchen/dashboard',
      icon: ChefHat,
      badgeColor: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20',
    },
    {
      role: 'DELIVERY_STAFF',
      name: 'Rahul Verma',
      title: 'Room Service Delivery Panel',
      targetPath: '/delivery',
      icon: BellRing,
      badgeColor: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    },
    {
      role: 'HOTEL_ADMIN',
      name: 'General Manager Vikas',
      title: 'Hotel Administration',
      targetPath: '/admin/dashboard',
      icon: Shield,
      badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    },
  ];

  const handle1ClickLogin = (account: (typeof demoAccounts)[0]) => {
    switchRole(account.role, account.room);
    showToast('Logged In', `Welcome back, ${account.name}!`, 'SUCCESS');
    navigate(account.targetPath);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    switchRole('GUEST', roomNumber || '205');
    showToast('Welcome!', `Logged in for Room ${roomNumber || '205'}.`, 'SUCCESS');
    navigate('/guest/menu');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        {/* BRAND & MONOGRAM HEADER (Section 105) */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Monogram size="lg" variant="brand" />
          </div>

          <h2 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            Smart Hotel Food Availability
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Welcome Back • Room Dining & Management Terminal
          </p>
        </div>

        {/* 1-CLICK DEMO ACCOUNTS CARD */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-4">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              1-Click Fast Demo Login
            </h3>
            <p className="text-[11px] text-slate-500">
              Select any role to test full guest, chef, runner, or admin workflows:
            </p>
          </div>

          <div className="space-y-2">
            {demoAccounts.map((acc, idx) => {
              const Icon = acc.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handle1ClickLogin(acc)}
                  className="w-full flex items-center justify-between p-3 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-brand-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all text-left group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-xl border shrink-0 ${acc.badgeColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                        {acc.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">{acc.title}</p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                </button>
              );
            })}
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold text-slate-400">
              <span className="bg-white dark:bg-slate-900 px-3">Or Login with Room Number</span>
            </div>
          </div>

          {/* ROOM LOGIN FORM */}
          <form onSubmit={handleCustomSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Hotel Room Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <DoorOpen className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  placeholder="e.g. 205"
                  required
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-600/20 transition-all"
            >
              Enter Room Dining &rarr;
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
