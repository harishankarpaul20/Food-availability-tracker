import React, { useState } from 'react';
import { useNotification } from '../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { formatRelativeTime } from '../../utils/formatters';
import { NotificationType } from '../../types';
import {
  Bell,
  CheckCircle2,
  AlertCircle,
  Tag,
  ChefHat,
  Info,
  CheckCheck,
  Trash2,
} from 'lucide-react';
import { EmptyState } from '../../components/common/EmptyState';

export const NotificationsPage: React.FC = () => {
  const { notifications, markAsRead, markAllAsRead } = useNotification();
  const navigate = useNavigate();

  const [activeType, setActiveType] = useState<string>('ALL');

  const filteredNotifs = notifications.filter((n) => {
    if (activeType === 'ALL') return true;
    return n.type === activeType;
  });

  const getIconForType = (type: NotificationType) => {
    switch (type) {
      case 'ORDER_STATUS':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
      case 'FOOD_AVAILABLE':
        return <ChefHat className="w-5 h-5 text-amber-500" />;
      case 'LOW_STOCK':
        return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'PROMOTION':
        return <Tag className="w-5 h-5 text-purple-500" />;
      default:
        return <Info className="w-5 h-5 text-brand-500" />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Notifications & Alerts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Order progress notifications, food restock alerts, and exclusive kitchen specials.
          </p>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <CheckCheck className="w-4 h-4 text-brand-600" />
            <span>Mark All Read</span>
          </button>
        )}
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setActiveType('ALL')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeType === 'ALL'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          All ({notifications.length})
        </button>

        <button
          onClick={() => setActiveType('ORDER_STATUS')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeType === 'ORDER_STATUS'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Order Updates
        </button>

        <button
          onClick={() => setActiveType('FOOD_AVAILABLE')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeType === 'FOOD_AVAILABLE'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Restocks
        </button>

        <button
          onClick={() => setActiveType('PROMOTION')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            activeType === 'PROMOTION'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          Special Offers
        </button>
      </div>

      {/* NOTIFICATIONS LIST */}
      {filteredNotifs.length === 0 ? (
        <EmptyState
          title="No notifications"
          description="You're all caught up! Updates about your room orders and restocked favorites will appear here."
          iconType="notifications"
          className="py-16"
        />
      ) : (
        <div className="space-y-3">
          {filteredNotifs.map((notif) => (
            <div
              key={notif.id}
              onClick={() => {
                markAsRead(notif.id);
                if (notif.link) navigate(notif.link);
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                notif.read
                  ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800/80 opacity-80'
                  : 'bg-brand-50/50 dark:bg-brand-950/40 border-brand-200 dark:border-brand-800 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shrink-0">
                {getIconForType(notif.type)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {notif.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap ml-2">
                    {formatRelativeTime(notif.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                  {notif.message}
                </p>
              </div>

              {!notif.read && (
                <span className="w-2 h-2 rounded-full bg-brand-600 shrink-0 mt-2" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
