import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useOrder } from '../../context/OrderContext';
import { useSettings } from '../../context/SettingsContext';
import { Monogram } from '../../components/brand/Monogram';
import { OrderTimeline } from '../../components/orders/OrderTimeline';
import { PrintableReceipt } from '../../components/orders/PrintableReceipt';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import {
  CheckCircle2,
  Clock,
  DoorOpen,
  ArrowRight,
  UtensilsCrossed,
  ShoppingBag,
  Printer,
  Sparkles,
} from 'lucide-react';

export const OrderSuccessPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, latestPlacedOrder } = useOrder();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const order = (orderId ? getOrderById(orderId) : null) || latestPlacedOrder;

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Order Not Found</h2>
        <Link to="/guest/menu" className="text-brand-600 font-bold hover:underline">
          &larr; Return to Food Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12 space-y-8 animate-in fade-in zoom-in-95 duration-200">
      {/* 1. MONOGRAM & SUCCESS CELEBRATION HEADER (Section 32 & 105) */}
      <div className="text-center space-y-3">
        <div className="flex justify-center mb-1">
          <Monogram size="md" variant="brand" />
        </div>

        <div className="w-16 h-16 rounded-3xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10 animate-bounce" />
        </div>

        <h1 className="font-serif font-black text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
          Order Submitted Successfully!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Your order has been successfully submitted to the hotel kitchen. The chef has received your culinary requests.
        </p>
      </div>

      {/* 2. ORDER DETAILS CARD (Section 32 & 33) */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-center">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Order ID</span>
            <span className="font-mono font-bold text-xs text-brand-600 dark:text-brand-400 mt-0.5 block">
              {order.id}
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Destination</span>
            <span className="font-bold text-xs text-slate-900 dark:text-white flex items-center justify-center gap-1 mt-0.5">
              <DoorOpen className="w-3.5 h-3.5 text-brand-600" /> Room {order.roomNumber}
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Estimated Time</span>
            <span className="font-bold text-xs text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5" /> 20–30 mins
            </span>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Grand Total</span>
            <span className="font-extrabold text-sm text-slate-900 dark:text-white mt-0.5 block">
              {formatCurrency(order.total, settings.currencySymbol)}
            </span>
          </div>
        </div>

        {/* Your Items Breakdown (Section 33) */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            Your Ordered Items
          </h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-800 overflow-hidden">
            {order.items.map((it, idx) => (
              <div
                key={idx}
                className="p-3.5 flex items-center justify-between bg-white dark:bg-slate-900 text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={it.image}
                    alt={it.foodName}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      {it.foodName}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Quantity: <strong>{it.quantity}</strong> • {formatCurrency(it.price, settings.currencySymbol)} each
                    </p>
                  </div>
                </div>

                <span className="font-bold text-slate-900 dark:text-white">
                  {formatCurrency(it.price * it.quantity, settings.currencySymbol)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* What Happens Next Timeline (Section 34) */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            What Happens Next?
          </h3>
          <OrderTimeline order={order} layout="horizontal" />
        </div>

        {/* SECTION 35: ACTION BUTTONS */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/guest/orders/${order.id}`}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-lg shadow-brand-600/25 transition-all hover:scale-105"
          >
            <span>Track My Order Live</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/guest/menu"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Order More Food</span>
          </Link>

          <Link
            to="/guest/orders"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>View All Orders</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
