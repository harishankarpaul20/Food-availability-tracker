import React, { useState } from 'react';
import { Order } from '../../types';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import { DoorOpen, Bike, CheckCircle2, Phone, Eye, AlertCircle } from 'lucide-react';
import { OrderDetailModal } from '../orders/OrderDetailModal';

interface DeliveryOrderCardProps {
  order: Order;
}

export const DeliveryOrderCard: React.FC<DeliveryOrderCardProps> = ({ order }) => {
  const { updateOrderStatus } = useOrder();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();
  const { settings } = useSettings();

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const runnerName = currentUser.name || 'Room Service Runner';

  const handlePickUp = () => {
    updateOrderStatus(order.id, 'OUT_FOR_DELIVERY', runnerName, 'Picked up from kitchen, on the way to room.');
    showToast('Out for Delivery', `Order #${order.id} is now on the way to Room ${order.roomNumber}!`, 'SUCCESS');
  };

  const handleMarkDelivered = () => {
    updateOrderStatus(order.id, 'DELIVERED', runnerName, 'Order delivered directly to guest room.');
    showToast('Delivered', `Order #${order.id} marked as delivered to Room ${order.roomNumber}.`, 'SUCCESS');
  };

  return (
    <>
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
        {/* ROOM & ORDER ID */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 font-extrabold text-sm border border-purple-200 dark:border-purple-800 flex items-center gap-1.5">
                <DoorOpen className="w-4 h-4" />
                <span>Room {order.roomNumber}</span>
              </span>
              <span className="text-xs text-slate-500 font-semibold">Floor {order.floor}</span>
            </div>

            <p className="text-xs font-bold text-slate-900 dark:text-white mt-2">
              {order.guestName}
            </p>
            <p className="text-[11px] text-slate-400 font-mono flex items-center gap-1 mt-0.5">
              <span>{order.id}</span> • <span>{formatDateTime(order.createdAt)}</span>
            </p>
          </div>

          <StatusBadge status={order.orderStatus} size="sm" />
        </div>

        {/* ITEMS LIST */}
        <div className="py-2 border-y border-slate-100 dark:border-slate-800/80 space-y-1.5 flex-1">
          {order.items.map((it, idx) => (
            <div key={idx} className="flex justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {it.quantity}× {it.foodName}
              </span>
              <span className="text-slate-400">
                {formatCurrency(it.price * it.quantity, settings.currencySymbol)}
              </span>
            </div>
          ))}

          {order.specialInstructions && (
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-1.5 mt-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{order.specialInstructions}</span>
            </div>
          )}
        </div>

        {/* ACTIONS */}
        <div className="space-y-3 pt-1">
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">
              Payment: <strong>{order.paymentMethod.replace(/_/g, ' ')}</strong>
            </span>
            <span className="font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(order.total, settings.currencySymbol)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {order.orderStatus === 'READY' && (
              <button
                onClick={handlePickUp}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/20 transition-all hover:scale-[1.02]"
              >
                <Bike className="w-4 h-4" />
                <span>Pick Up & Start Delivery</span>
              </button>
            )}

            {order.orderStatus === 'OUT_FOR_DELIVERY' && (
              <button
                onClick={handleMarkDelivered}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Delivered to Room {order.roomNumber}</span>
              </button>
            )}

            {order.orderStatus === 'DELIVERED' && (
              <div className="flex-1 text-center py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-800">
                Delivered Successfully ✓
              </div>
            )}

            <button
              onClick={() => setIsDetailOpen(true)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              title="View full order"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <OrderDetailModal order={order} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
    </>
  );
};
