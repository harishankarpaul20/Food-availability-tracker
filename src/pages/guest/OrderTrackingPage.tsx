import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useOrder } from '../../context/OrderContext';
import { useSettings } from '../../context/SettingsContext';
import { OrderTimeline } from '../../components/orders/OrderTimeline';
import { PrintableReceipt } from '../../components/orders/PrintableReceipt';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ReviewModal } from '../../components/orders/ReviewModal';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import {
  ArrowLeft,
  Clock,
  DoorOpen,
  Phone,
  Printer,
  Star,
  CheckCircle2,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react';

export const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, guestOrders } = useOrder();
  const { settings } = useSettings();

  const [reviewFood, setReviewFood] = useState<{ id: string; name: string } | null>(null);

  const order = orderId ? getOrderById(orderId) : guestOrders[0];

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">No Active Order Found</h2>
        <Link to="/guest/orders" className="text-brand-600 font-bold hover:underline">
          &larr; View My Order History
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* HEADER & NAVIGATION */}
      <div className="flex items-center justify-between">
        <Link
          to="/guest/orders"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-600"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Orders
        </Link>

        <div className="flex items-center gap-2">
          <StatusBadge status={order.orderStatus} size="md" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: LIVE TRACKER & TIMELINE (Section 36 & 37) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6">
            <div>
              <span className="text-[10px] uppercase font-bold text-brand-600 dark:text-brand-400">
                Live Kitchen Delivery Tracker
              </span>
              <h1 className="font-serif font-bold text-2xl text-slate-900 dark:text-white mt-0.5">
                Order #{order.id}
              </h1>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                <DoorOpen className="w-3.5 h-3.5 text-brand-600" />
                <span>Room {order.roomNumber} (Floor {order.floor})</span>
                <span>•</span>
                <span>{formatDateTime(order.createdAt)}</span>
              </p>
            </div>

            {/* Estimated Arrival Time Card */}
            {order.orderStatus !== 'DELIVERED' && order.orderStatus !== 'CANCELLED' && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                    <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-950 dark:text-amber-200">
                      Estimated Arrival
                    </h4>
                    <p className="text-xs font-extrabold text-amber-900 dark:text-amber-100">
                      ~{order.estimatedDeliveryMinutes || 25} minutes from order
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-amber-700 dark:text-amber-400 font-semibold">
                  Live Cooking
                </span>
              </div>
            )}

            {/* Vertical Visual Timeline */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                Stage Progress History
              </h3>
              <OrderTimeline order={order} layout="vertical" />
            </div>

            {/* Room Service Runner Info */}
            {order.assignedStaffName && (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Assigned Runner</span>
                  <span className="font-bold text-slate-900 dark:text-white">{order.assignedStaffName}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-500">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Dial Ext. 104</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: ITEMS BREAKDOWN & PRINTABLE RECEIPT */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-4">
            <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Ordered Items ({order.items.length})
            </h3>

            <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800">
              {order.items.map((item, idx) => (
                <div key={idx} className="pt-3 first:pt-0 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.foodName} className="w-11 h-11 rounded-xl object-cover" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{item.foodName}</p>
                      <p className="text-[11px] text-slate-400">Qty: {item.quantity}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-slate-900 dark:text-white block">
                      {formatCurrency(item.price * item.quantity, settings.currencySymbol)}
                    </span>
                    {order.orderStatus === 'DELIVERED' && (
                      <button
                        onClick={() => setReviewFood({ id: item.foodId, name: item.foodName })}
                        className="text-[10px] text-brand-600 dark:text-brand-400 font-bold hover:underline inline-flex items-center gap-0.5"
                      >
                        <Star className="w-3 h-3" /> Rate
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Financial Summary */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>{formatCurrency(order.subtotal, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Charge:</span>
                <span>{formatCurrency(order.serviceCharge, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST / Tax:</span>
                <span>{formatCurrency(order.tax, settings.currencySymbol)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount:</span>
                  <span>-{formatCurrency(order.discount, settings.currencySymbol)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between text-sm font-black text-slate-900 dark:text-white">
                <span>Total Amount:</span>
                <span className="text-brand-600 dark:text-brand-400">
                  {formatCurrency(order.total, settings.currencySymbol)}
                </span>
              </div>
            </div>

            <PrintableReceipt order={order} showButton />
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
    </div>
  );
};
