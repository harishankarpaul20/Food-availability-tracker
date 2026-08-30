import React, { useState } from 'react';
import { couponService } from '../../services/couponService';
import { Coupon } from '../../types';
import { CouponFormModal } from '../../components/admin/CouponFormModal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';
import { useNotification } from '../../context/NotificationContext';
import { Plus, Percent, Edit2, Trash2, Tag, Calendar, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';

export const AdminDiscountsPage: React.FC = () => {
  const { settings } = useSettings();
  const { showToast } = useNotification();

  const [coupons, setCoupons] = useState<Coupon[]>(couponService.getCoupons());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [couponToEdit, setCouponToEdit] = useState<Coupon | null>(null);
  const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);

  const refreshCoupons = () => {
    setCoupons(couponService.getCoupons());
  };

  const handleConfirmDelete = () => {
    if (couponToDelete) {
      couponService.deleteCoupon(couponToDelete.id);
      showToast('Coupon Deleted', `Promo code "${couponToDelete.code}" deleted.`, 'SUCCESS');
      setCouponToDelete(null);
      refreshCoupons();
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Promo Codes & Food Discounts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure room service promotions, welcome discounts, and percentage vouchers.
          </p>
        </div>

        <button
          onClick={() => {
            setCouponToEdit(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Create Promo Code</span>
        </button>
      </div>

      {/* COUPONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <div
            key={coupon.id}
            className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-black text-sm text-brand-600 dark:text-brand-400 px-3 py-1 rounded-xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800">
                  {coupon.code}
                </span>

                {coupon.isActive ? (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-[10px]">
                    Active
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold text-[10px]">
                    Inactive
                  </span>
                )}
              </div>

              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                {coupon.discountType === 'PERCENTAGE'
                  ? `${coupon.discountValue}% OFF`
                  : `₹${coupon.discountValue} FLAT OFF`}
              </h3>

              <p className="text-xs text-slate-500 mt-1">{coupon.description}</p>

              <div className="mt-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs space-y-1 text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Min Order:</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {formatCurrency(coupon.minimumOrderAmount, settings.currencySymbol)}
                  </span>
                </div>
                {coupon.maxDiscountAmount && (
                  <div className="flex justify-between">
                    <span>Max Cap:</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatCurrency(coupon.maxDiscountAmount, settings.currencySymbol)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Expires:</span>
                  <span>{coupon.validUntil.split('T')[0]}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2 text-xs">
              <button
                onClick={() => {
                  setCouponToEdit(coupon);
                  setIsFormOpen(true);
                }}
                className="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg"
                title="Edit Coupon"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setCouponToDelete(coupon)}
                className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                title="Delete Coupon"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <CouponFormModal
        couponToEdit={couponToEdit}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setCouponToEdit(null);
        }}
        onSaved={refreshCoupons}
      />

      <ConfirmationModal
        isOpen={!!couponToDelete}
        title="Delete Promo Code"
        message={`Are you sure you want to delete promo code "${couponToDelete?.code}"?`}
        confirmLabel="Delete Coupon"
        isDestructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setCouponToDelete(null)}
      />
    </div>
  );
};
