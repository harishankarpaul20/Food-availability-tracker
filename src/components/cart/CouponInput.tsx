import React from 'react';
import { useCart } from '../../context/CartContext';
import { Tag, Check, X } from 'lucide-react';

export const CouponInput: React.FC = () => {
  const {
    appliedCoupon,
    couponCodeInput,
    setCouponCodeInput,
    couponDiscountAmount,
    couponMessage,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    applyCoupon(couponCodeInput);
  };

  return (
    <div className="space-y-2">
      {appliedCoupon ? (
        <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-emerald-600" />
            <div>
              <span className="font-bold uppercase tracking-wider">{appliedCoupon.code}</span>
              <span className="block text-[11px] text-emerald-600 dark:text-emerald-400">
                You saved ₹{couponDiscountAmount}!
              </span>
            </div>
          </div>
          <button
            onClick={removeCoupon}
            className="p-1 rounded-lg text-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900"
            title="Remove coupon"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleApply} className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Tag className="w-3.5 h-3.5" />
            </div>
            <input
              type="text"
              value={couponCodeInput}
              onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
              placeholder="Promo Code (e.g. DINNER10)"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 uppercase font-semibold"
            />
          </div>
          <button
            type="submit"
            disabled={!couponCodeInput.trim()}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:bg-slate-800 disabled:opacity-40 transition-all"
          >
            Apply
          </button>
        </form>
      )}

      {couponMessage && !appliedCoupon && (
        <p className="text-[11px] text-rose-500 font-medium">{couponMessage}</p>
      )}
    </div>
  );
};
