import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrder } from '../../context/OrderContext';
import { useFood } from '../../context/FoodContext';
import { useNotification } from '../../context/NotificationContext';
import { User, DoorOpen, Heart, ShoppingBag, Check, ShieldCheck, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export const GuestProfilePage: React.FC = () => {
  const { currentUser, currentRoomNumber, updateProfile, setRoomNumber } = useAuth();
  const { guestOrders } = useOrder();
  const { favorites } = useFood();
  const { showToast } = useNotification();

  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [room, setRoom] = useState(currentRoomNumber || '205');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, roomNumber: room });
    setRoomNumber(room);
    setIsSaved(true);
    showToast('Profile Updated', 'Your guest preferences have been saved.', 'SUCCESS');
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      {/* PROFILE HEADER */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-brand-950 to-slate-950 text-white shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-brand-600 to-amber-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shrink-0">
          {currentUser.name.charAt(0)}
        </div>

        <div className="space-y-1 min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold mb-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Verified Guest • Room {currentRoomNumber || '205'}</span>
          </div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-white">
            {currentUser.name}
          </h1>
          <p className="text-xs text-slate-300 flex items-center justify-center sm:justify-start gap-3 mt-1">
            <span>{currentUser.email}</span>
            <span>•</span>
            <span>{currentUser.phone}</span>
          </p>
        </div>
      </div>

      {/* QUICK STATS */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 text-center shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Orders</span>
          <span className="text-xl font-extrabold text-slate-900 dark:text-white mt-1 block">
            {guestOrders.length}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 text-center shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Favorite Foods</span>
          <span className="text-xl font-extrabold text-rose-500 mt-1 block">
            {favorites.length}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 text-center shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Room</span>
          <span className="text-xl font-extrabold text-brand-600 dark:text-brand-400 mt-1 block">
            {currentRoomNumber || '205'}
          </span>
        </div>
      </div>

      {/* EDIT PROFILE FORM */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
            Guest Details & Room Settings
          </h3>
          <p className="text-xs text-slate-500">Update your contact details for room dining notifications</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hotel Room Number</label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/scan-room-qr"
              className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
            >
              Scan Table QR to Auto-Sync Room &rarr;
            </Link>

            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
            >
              <Check className="w-4 h-4" />
              <span>{isSaved ? 'Saved!' : 'Save Preferences'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
