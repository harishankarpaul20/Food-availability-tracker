import React from 'react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export const QuickOrderBar: React.FC = () => {
  const { itemCount, total, setIsCartDrawerOpen } = useCart();
  const { settings } = useSettings();
  const navigate = useNavigate();

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 p-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto">
        <div className="p-3.5 sm:p-4 rounded-3xl bg-slate-900/95 dark:bg-slate-900/95 text-white border border-slate-700/80 shadow-2xl backdrop-blur-md flex items-center justify-between gap-4 animate-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-md">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200">
                  {itemCount} {itemCount === 1 ? 'Item Selected' : 'Items Selected'}
                </span>
                <span className="text-slate-500">•</span>
                <span className="text-sm sm:text-base font-extrabold text-amber-400">
                  {formatCurrency(total, settings.currencySymbol)}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Includes taxes & room delivery service
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-colors hidden sm:inline-flex"
            >
              Review Cart
            </button>
            <button
              onClick={() => navigate('/guest/checkout')}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-extrabold shadow-lg shadow-brand-600/30 transition-all hover:scale-105"
            >
              <span>View Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
