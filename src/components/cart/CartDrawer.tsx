import React from 'react';
import { useCart } from '../../context/CartContext';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CartItemRow } from './CartItemRow';
import { CouponInput } from './CouponInput';
import { EmptyState } from '../common/EmptyState';
import { formatCurrency } from '../../utils/formatters';
import { X, ShoppingBag, ArrowRight, Trash2, DoorOpen } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    clearCart,
    itemCount,
    subtotal,
    serviceCharge,
    tax,
    total,
    couponDiscountAmount,
  } = useCart();

  const { settings } = useSettings();
  const { currentRoomNumber } = useAuth();
  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    navigate('/guest/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-250">
          {/* DRAWER HEADER */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
                  Your Room Dining Cart
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                  <DoorOpen className="w-3 h-3 text-brand-600" />
                  <span>Delivering to Room {currentRoomNumber || '205'}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                  title="Clear Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsCartDrawerOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* CART ITEMS LIST (Scrollable) */}
          <div className="flex-1 p-4 sm:p-5 overflow-y-auto custom-scrollbar space-y-3">
            {cartItems.length === 0 ? (
              <EmptyState
                title="Your cart is empty"
                description="Browse our live food availability and add delicious dishes to order directly to your hotel room."
                iconType="cart"
                actionText="Explore Food Menu"
                onActionClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('/guest/menu');
                }}
                className="py-12"
              />
            ) : (
              <>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <CartItemRow key={item.food.id} item={item} />
                  ))}
                </div>

                {/* Promo Coupon Section */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <CouponInput />
                </div>
              </>
            )}
          </div>

          {/* FINANCIAL SUMMARY & CHECKOUT BUTTON */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/60 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {formatCurrency(subtotal, settings.currencySymbol)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Service Charge ({settings.serviceChargePercentage}%):</span>
                  <span>{formatCurrency(serviceCharge, settings.currencySymbol)}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST / Tax ({settings.taxPercentage}%):</span>
                  <span>{formatCurrency(tax, settings.currencySymbol)}</span>
                </div>

                {couponDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                    <span>Discount:</span>
                    <span>-{formatCurrency(couponDiscountAmount, settings.currencySymbol)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-sm font-bold text-slate-900 dark:text-white">
                  <span>Grand Total:</span>
                  <span className="text-base text-brand-600 dark:text-brand-400">
                    {formatCurrency(total, settings.currencySymbol)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-lg shadow-brand-600/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
