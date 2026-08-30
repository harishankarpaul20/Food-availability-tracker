import React from 'react';
import { useNotification } from '../../context/NotificationContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useNotification();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-3">
      {toasts.map((toast) => {
        let Icon = Info;
        let colorClass = 'border-brand-200 dark:border-brand-800 bg-white dark:bg-slate-900 text-brand-600';

        if (toast.type === 'SUCCESS' || toast.type === 'FOOD_AVAILABLE') {
          Icon = CheckCircle2;
          colorClass = 'border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 text-emerald-600';
        } else if (toast.type === 'ERROR' || toast.type === 'LOW_STOCK') {
          Icon = AlertCircle;
          colorClass = 'border-rose-200 dark:border-rose-800 bg-white dark:bg-slate-900 text-rose-600';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-xl backdrop-blur-md animate-in slide-in-from-bottom-3 duration-200 ${colorClass}`}
          >
            <Icon className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                {toast.title}
              </h4>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
