import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useRoom } from '../../context/RoomContext';
import { useSettings } from '../../context/SettingsContext';
import { useNotification } from '../../context/NotificationContext';
import { useNavigate, Link } from 'react-router-dom';
import { CartItemRow } from '../../components/cart/CartItemRow';
import { CouponInput } from '../../components/cart/CouponInput';
import { validateRoom } from '../../utils/validation';
import { formatCurrency } from '../../utils/formatters';
import { PaymentMethod } from '../../types';
import {
  DoorOpen,
  User as UserIcon,
  Phone,
  CreditCard,
  Banknote,
  Receipt,
  ShieldCheck,
  Clock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Lock,
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cartItems, subtotal, serviceCharge, tax, total, couponDiscountAmount, appliedCoupon } = useCart();
  const { createOrder } = useOrder();
  const { currentUser, currentRoomNumber, setRoomNumber } = useAuth();
  const { rooms } = useRoom();
  const { settings } = useSettings();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [guestName, setGuestName] = useState(currentUser.name || 'Aditya Sharma');
  const [guestPhone, setGuestPhone] = useState(currentUser.phone || '+91 98201 22205');
  const [inputRoom, setInputRoom] = useState(currentRoomNumber || '205');
  const [selectedFloor, setSelectedFloor] = useState<number>(2);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('PAY_AT_ROOM');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string>('');

  // Auto detect floor from room number
  useEffect(() => {
    const matchedRoom = rooms.find((r) => r.roomNumber === inputRoom.trim());
    if (matchedRoom) {
      setSelectedFloor(matchedRoom.floor);
    }
  }, [inputRoom, rooms]);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center space-y-4">
        <h2 className="font-serif font-bold text-2xl text-slate-900 dark:text-white">
          Your Cart is Empty
        </h2>
        <p className="text-xs text-slate-500">
          Please select delicious dishes from our food menu before proceeding to room checkout.
        </p>
        <Link
          to="/guest/menu"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 text-white text-xs font-bold shadow-md"
        >
          <span>Browse Food Menu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // 1. Validation: Kitchen Operational State
    if (!settings.isKitchenOpenManual || !settings.isAcceptingOrders) {
      setFormError('The kitchen is currently closed or has temporarily paused incoming orders.');
      showToast('Kitchen Paused', 'Unable to submit order. Kitchen is not accepting orders.', 'ERROR');
      return;
    }

    // 2. Validation: Room Check
    const roomValidation = validateRoom(inputRoom, rooms);
    if (!roomValidation.isValid) {
      setFormError(roomValidation.message || 'Invalid room number.');
      showToast('Room Verification Failed', roomValidation.message || 'Invalid room', 'ERROR');
      return;
    }

    // 3. Validation: Guest details
    if (!guestName.trim()) {
      setFormError('Please provide your guest name.');
      return;
    }

    // Section 30: Prevent duplicate clicks with state lock
    setIsSubmitting(true);

    try {
      // Update persistent room in auth context
      setRoomNumber(inputRoom.trim());

      // Create Order in Database (Section 31 & 94)
      const placedOrder = await createOrder({
        roomNumber: inputRoom.trim(),
        floor: roomValidation.room ? roomValidation.room.floor : selectedFloor,
        paymentMethod,
        specialInstructions: specialInstructions.trim() || undefined,
      });

      showToast('Order Submitted', `Order #${placedOrder.id} received by the kitchen!`, 'SUCCESS');

      // Section 32: Redirect to Success Page
      navigate(`/guest/orders/success/${placedOrder.id}`);
    } catch (err: any) {
      setFormError(err.message || 'Failed to submit order. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* CHECKOUT HEADER */}
      <div className="space-y-1">
        <h1 className="font-serif font-black text-3xl text-slate-900 dark:text-white tracking-tight">
          Complete Your Order
        </h1>
        <p className="text-xs text-slate-500">
          Review room service delivery details and confirm your dining request
        </p>
      </div>

      {formError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: GUEST & ROOM DETAILS (Section 26 & 27) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Guest Details */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <UserIcon className="w-4 h-4 text-brand-600" />
              <span>1. Guest Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Guest Name *
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  placeholder="e.g. Aditya Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="text"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  required
                  placeholder="e.g. +91 98201 22205"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white font-medium"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Hotel Room Verification (Section 27) */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <DoorOpen className="w-4 h-4 text-brand-600" />
                <span>2. Room Delivery Coordinates</span>
              </h3>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Room Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Hotel Room Number *
                </label>
                <input
                  type="text"
                  value={inputRoom}
                  onChange={(e) => setInputRoom(e.target.value)}
                  required
                  placeholder="e.g. 205"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-500 bg-brand-50/20 dark:bg-slate-950 text-slate-900 dark:text-white font-extrabold text-sm"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Delivery runner will knock directly at Room {inputRoom || '205'}
                </span>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Floor Level
                </label>
                <input
                  type="number"
                  value={selectedFloor}
                  readOnly
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold cursor-not-allowed"
                />
              </div>
            </div>

            {/* Special Instructions (Section 26) */}
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 text-xs">
                Special Delivery Requests / Utensils
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Please bring extra plates, spoons, and warm water."
                rows={2}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Card 3: Payment Options (Section 28) */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-brand-600" />
              <span>3. Payment Selection</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Option 1: Pay at Room */}
              <button
                type="button"
                onClick={() => setPaymentMethod('PAY_AT_ROOM')}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  paymentMethod === 'PAY_AT_ROOM'
                    ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 text-brand-900 dark:text-brand-200 shadow-sm ring-1 ring-brand-600'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <Receipt className="w-5 h-5 text-brand-600 mb-2" />
                <span className="text-xs font-bold block">Pay at Room</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Card / Cash at Door</span>
              </button>

              {/* Option 2: Cash on Delivery */}
              <button
                type="button"
                onClick={() => setPaymentMethod('CASH')}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  paymentMethod === 'CASH'
                    ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 text-brand-900 dark:text-brand-200 shadow-sm ring-1 ring-brand-600'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <Banknote className="w-5 h-5 text-emerald-600 mb-2" />
                <span className="text-xs font-bold block">Cash Payment</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Exact change welcome</span>
              </button>

              {/* Option 3: Online Payment (Simulated) */}
              <button
                type="button"
                onClick={() => setPaymentMethod('CARD')}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  paymentMethod === 'CARD'
                    ? 'border-brand-600 bg-brand-50/70 dark:bg-brand-950/40 text-brand-900 dark:text-brand-200 shadow-sm ring-1 ring-brand-600'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <CreditCard className="w-5 h-5 text-purple-600 mb-2" />
                <span className="text-xs font-bold block">UPI / Card</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Instant simulation</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY & SUBMIT BUTTON (Section 29 & 30) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-5 sticky top-24">
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Order Summary ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
            </h3>

            {/* Items review list */}
            <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.food.id}
                  className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-800"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {item.food.name}
                    </span>
                    <span className="text-slate-400 font-mono">×{item.quantity}</span>
                  </div>
                  <span className="font-extrabold text-slate-900 dark:text-white">
                    {formatCurrency(item.food.price * item.quantity, settings.currencySymbol)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code Input */}
            <CouponInput />

            {/* Totals Breakdown */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatCurrency(subtotal, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Service Charge ({settings.serviceChargePercentage}%):</span>
                <span>{formatCurrency(serviceCharge, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>GST / Tax ({settings.taxPercentage}%):</span>
                <span>{formatCurrency(tax, settings.currencySymbol)}</span>
              </div>

              {couponDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Discount ({appliedCoupon?.code}):</span>
                  <span>-{formatCurrency(couponDiscountAmount, settings.currencySymbol)}</span>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-base font-black text-slate-900 dark:text-white">
                <span>Total Amount:</span>
                <span className="text-brand-600 dark:text-brand-400">
                  {formatCurrency(total, settings.currencySymbol)}
                </span>
              </div>
            </div>

            {/* SUBMIT BUTTON WITH DOUBLE-CLICK GUARD (Section 29 & 30) */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white text-sm font-extrabold shadow-xl shadow-brand-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Order to Kitchen...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Confirm & Submit Order &rarr;</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-center text-slate-400">
              Instant transmission directly to Executive Chef's terminal.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
