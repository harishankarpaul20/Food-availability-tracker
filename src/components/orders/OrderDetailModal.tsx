import React, { useState } from 'react';
import { Order } from '../../types';
import { OrderTimeline } from './OrderTimeline';
import { PrintableReceipt } from './PrintableReceipt';
import { ReviewModal } from './ReviewModal';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { X, DoorOpen, Star, RefreshCw, Printer } from 'lucide-react';
import { useFood } from '../../context/FoodContext';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

interface OrderDetailModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const OrderDetailModal: React.FC<OrderDetailModalProps> = ({ order, isOpen, onClose }) => {
  const { settings } = useSettings();
  const { foods } = useFood();
  const { addToCart } = useCart();
  const { role } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'details' | 'timeline' | 'receipt'>('details');
  const [reviewFood, setReviewFood] = useState<{ id: string; name: string } | null>(null);

  if (!isOpen || !order) return null;

  const handleReorder = () => {
    order.items.forEach((item) => {
      const liveFood = foods.find((f) => f.id === item.foodId);
      if (liveFood && liveFood.quantity > 0) {
        addToCart(liveFood, item.quantity, item.specialInstructions);
      }
    });
    onClose();
    navigate('/guest/checkout');
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

        <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-6">
          {/* MODAL HEADER */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/60 dark:bg-slate-950/40">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={order.orderStatus} size="sm" />
                <span className="text-xs font-bold text-slate-500 font-mono">{order.id}</span>
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
                <span>Room Service Order</span>
                <span className="text-xs font-normal text-slate-500 flex items-center gap-1">
                  <DoorOpen className="w-3.5 h-3.5" /> Room {order.roomNumber} (Floor {order.floor})
                </span>
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* TAB SWITCHER */}
          <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 pt-3 gap-6 text-xs font-bold">
            <button
              onClick={() => setActiveTab('details')}
              className={`pb-3 transition-colors border-b-2 ${
                activeTab === 'details'
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Order Details ({order.items.length} items)
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`pb-3 transition-colors border-b-2 ${
                activeTab === 'timeline'
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Live Timeline ({order.timeline.length} events)
            </button>
            <button
              onClick={() => setActiveTab('receipt')}
              className={`pb-3 transition-colors border-b-2 ${
                activeTab === 'receipt'
                  ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Print Receipt
            </button>
          </div>

          {/* TAB CONTENT (Scrollable) */}
          <div className="p-6 max-h-[calc(80vh-14rem)] overflow-y-auto custom-scrollbar">
            {activeTab === 'details' && (
              <div className="space-y-6">
                {/* Items List */}
                <div className="space-y-3">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.foodName}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <p className="text-xs font-bold text-slate-900 dark:text-white">
                            {item.foodName}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {formatCurrency(item.price, settings.currencySymbol)} × {item.quantity}
                          </p>
                          {item.specialInstructions && (
                            <p className="text-[10px] text-amber-600 dark:text-amber-400 italic">
                              Note: {item.specialInstructions}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                          {formatCurrency(item.price * item.quantity, settings.currencySymbol)}
                        </span>
                        {order.orderStatus === 'DELIVERED' && role === 'GUEST' && (
                          <button
                            onClick={() => setReviewFood({ id: item.foodId, name: item.foodName })}
                            className="text-[10px] font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-0.5"
                          >
                            <Star className="w-3 h-3" /> Review
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Financial Summary */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(order.subtotal, settings.currencySymbol)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Service Charge ({settings.serviceChargePercentage}%):</span>
                    <span>{formatCurrency(order.serviceCharge, settings.currencySymbol)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>GST / Tax ({settings.taxPercentage}%):</span>
                    <span>{formatCurrency(order.tax, settings.currencySymbol)}</span>
                  </div>
                  {order.discount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span>Discount ({order.couponCode || 'Promo'}):</span>
                      <span>-{formatCurrency(order.discount, settings.currencySymbol)}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                    <span>Total Paid / Billed:</span>
                    <span className="text-brand-600 dark:text-brand-400">
                      {formatCurrency(order.total, settings.currencySymbol)}
                    </span>
                  </div>
                </div>

                {/* Metadata info */}
                <div className="grid grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400 p-3 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Payment Method:</span>
                    <span>{order.paymentMethod.replace(/_/g, ' ')} ({order.paymentStatus})</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Ordered At:</span>
                    <span>{formatDateTime(order.createdAt)}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'timeline' && (
              <div className="py-2">
                <OrderTimeline order={order} layout="vertical" />
              </div>
            )}

            {activeTab === 'receipt' && (
              <div className="py-2">
                <PrintableReceipt order={order} />
              </div>
            )}
          </div>

          {/* FOOTER ACTIONS */}
          <div className="p-4 sm:p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between">
            <div className="text-xs text-slate-500">
              Need assistance? Dial <strong>Ext. 104</strong>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleReorder}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Order Again</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {reviewFood && (
        <ReviewModal
          orderId={order.id}
          foodId={reviewFood.id}
          foodName={reviewFood.name}
          isOpen={!!reviewFood}
          onClose={() => setReviewFood(null)}
        />
      )}
    </>
  );
};
