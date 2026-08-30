import React, { useState, useEffect } from 'react';
import { Coupon, DiscountType } from '../../types';
import { couponService } from '../../services/couponService';
import { useNotification } from '../../context/NotificationContext';
import { X, Percent, Check } from 'lucide-react';

interface CouponFormModalProps {
  couponToEdit?: Coupon | null;
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export const CouponFormModal: React.FC<CouponFormModalProps> = ({
  couponToEdit,
  isOpen,
  onClose,
  onSaved,
}) => {
  const { showToast } = useNotification();

  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');
  const [discountType, setDiscountType] = useState<DiscountType>('PERCENTAGE');
  const [discountValue, setDiscountValue] = useState<number>(10);
  const [minimumOrderAmount, setMinimumOrderAmount] = useState<number>(500);
  const [maxDiscountAmount, setMaxDiscountAmount] = useState<number>(200);
  const [validUntil, setValidUntil] = useState<string>('2026-12-31');
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (couponToEdit) {
      setCode(couponToEdit.code);
      setDescription(couponToEdit.description);
      setDiscountType(couponToEdit.discountType);
      setDiscountValue(couponToEdit.discountValue);
      setMinimumOrderAmount(couponToEdit.minimumOrderAmount);
      setMaxDiscountAmount(couponToEdit.maxDiscountAmount || 200);
      setValidUntil(couponToEdit.validUntil.split('T')[0]);
      setIsActive(couponToEdit.isActive);
    } else {
      setCode('');
      setDescription('');
      setDiscountType('PERCENTAGE');
      setDiscountValue(10);
      setMinimumOrderAmount(500);
      setMaxDiscountAmount(200);
      setValidUntil('2026-12-31');
      setIsActive(true);
    }
  }, [couponToEdit]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    if (couponToEdit) {
      couponService.updateCoupon(couponToEdit.id, {
        code,
        description,
        discountType,
        discountValue,
        minimumOrderAmount,
        maxDiscountAmount: discountType === 'PERCENTAGE' ? maxDiscountAmount : undefined,
        validUntil: `${validUntil}T23:59:59Z`,
        isActive,
      });
      showToast('Coupon Updated', `Coupon code "${code}" updated.`, 'SUCCESS');
    } else {
      couponService.addCoupon({
        code,
        description,
        discountType,
        discountValue,
        minimumOrderAmount,
        maxDiscountAmount: discountType === 'PERCENTAGE' ? maxDiscountAmount : undefined,
        validUntil: `${validUntil}T23:59:59Z`,
        isActive,
      });
      showToast('Coupon Created', `New promo code "${code}" created.`, 'SUCCESS');
    }

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 border border-brand-200 dark:border-brand-800">
              <Percent className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {couponToEdit ? 'Edit Coupon Code' : 'Create Promo Code'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Coupon Code *</label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              placeholder="e.g. DINNER15"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-mono font-bold uppercase"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Promo Description</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="15% OFF on dinner curries above ₹500"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Discount Type</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as DiscountType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-semibold"
              >
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FIXED_AMOUNT">Fixed Amount (₹)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Discount Value ({discountType === 'PERCENTAGE' ? '%' : '₹'})
              </label>
              <input
                type="number"
                min="1"
                value={discountValue}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Min Order (₹)</label>
              <input
                type="number"
                min="0"
                value={minimumOrderAmount}
                onChange={(e) => setMinimumOrderAmount(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
              />
            </div>

            {discountType === 'PERCENTAGE' && (
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Max Cap (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={maxDiscountAmount}
                  onChange={(e) => setMaxDiscountAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-bold"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white"
            />
          </div>

          <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 text-brand-600 rounded"
            />
            <span className="font-bold text-slate-800 dark:text-slate-200">Active Coupon</span>
          </label>

          <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-brand-600 text-white font-bold shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>{couponToEdit ? 'Save Changes' : 'Create Coupon'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
