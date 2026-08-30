import React, { useState } from 'react';
import { Order } from '../../types';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import {
  Clock,
  DoorOpen,
  ChefHat,
  PackageCheck,
  Check,
  X,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { OrderDetailModal } from '../orders/OrderDetailModal';

interface KitchenOrderCardProps {
  order: Order;
}

export const KitchenOrderCard: React.FC<KitchenOrderCardProps> = ({ order }) => {
  const { updateOrderStatus } = useOrder();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();
  const { settings } = useSettings();

  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isRejectOpen, setIsRejectOpen] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const chefName = currentUser.name || 'Kitchen Staff';

  const handleAccept = () => {
    updateOrderStatus(order.id, 'ACCEPTED', chefName, 'Order accepted by chef.');
    showToast('Order Accepted', `Order #${order.id} accepted for preparation.`, 'SUCCESS');
  };

  const handleStartPreparing = () => {
    updateOrderStatus(order.id, 'PREPARING', chefName, 'Cooking started in kitchen.');
    showToast('Started Cooking', `Order #${order.id} is now in preparation.`, 'INFO');
  };

  const handleMarkReady = () => {
    updateOrderStatus(order.id, 'READY', chefName, 'Food packaged and ready for room service.');
    showToast('Order Ready', `Order #${order.id} marked ready for pickup!`, 'SUCCESS');
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectReason.trim()) return;
    updateOrderStatus(order.id, 'REJECTED', chefName, rejectReason);
    showToast('Order Rejected', `Order #${order.id} rejected.`, 'ERROR');
    setIsRejectOpen(false);
  };

  return (
    <>
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4">
        {/* HEADER: ID, Room, Status */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xs text-brand-600 dark:text-brand-400">
                {order.id}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                <DoorOpen className="w-3.5 h-3.5 text-brand-600" />
                <span>Room {order.roomNumber}</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Guest: <strong>{order.guestName}</strong> • {formatDateTime(order.createdAt)}
            </p>
          </div>

          <StatusBadge status={order.orderStatus} size="sm" />
        </div>

        {/* ITEMS LIST */}
        <div className="space-y-2 py-2 border-y border-slate-100 dark:border-slate-800/80 flex-1">
          {order.items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 font-extrabold flex items-center justify-center text-[11px]">
                  {item.quantity}×
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {item.foodName}
                </span>
              </div>
              {item.specialInstructions && (
                <span className="text-[10px] text-amber-600 dark:text-amber-400 italic">
                  "{item.specialInstructions}"
                </span>
              )}
            </div>
          ))}

          {/* Guest Order Special Instructions */}
          {order.specialInstructions && (
            <div className="p-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-1.5 mt-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                <strong>Note:</strong> {order.specialInstructions}
              </span>
            </div>
          )}
        </div>

        {/* TOTAL & KITCHEN ACTION BUTTONS */}
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 font-medium">Est. Prep Time: ~{order.estimatedDeliveryMinutes}m</span>
            <span className="font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(order.total, settings.currencySymbol)}
            </span>
          </div>

          {/* DYNAMIC WORKFLOW BUTTONS */}
          <div className="flex items-center gap-2">
            {order.orderStatus === 'SUBMITTED' && (
              <>
                <button
                  onClick={() => setIsRejectOpen(true)}
                  className="px-3 py-2 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 text-xs font-bold transition-colors"
                >
                  Reject
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md transition-all hover:scale-[1.02]"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Accept Order</span>
                </button>
              </>
            )}

            {order.orderStatus === 'ACCEPTED' && (
              <button
                onClick={handleStartPreparing}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02]"
              >
                <ChefHat className="w-4 h-4" />
                <span>Start Preparing</span>
              </button>
            )}

            {order.orderStatus === 'PREPARING' && (
              <button
                onClick={handleMarkReady}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all hover:scale-[1.02]"
              >
                <PackageCheck className="w-4 h-4" />
                <span>Mark Food Ready</span>
              </button>
            )}

            {order.orderStatus === 'READY' && (
              <div className="w-full text-center py-2 px-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 text-xs font-bold border border-teal-200 dark:border-teal-800">
                Awaiting Room Service Runner
              </div>
            )}

            <button
              onClick={() => setIsDetailOpen(true)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              title="View full order info"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* REJECT MODAL */}
      {isRejectOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/70" onClick={() => setIsRejectOpen(false)} />
          <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Reject Order #{order.id}</h3>
            <p className="text-xs text-slate-500">Provide a reason to notify guest (e.g. ingredients out of stock):</p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Tandoor oven undergoing maintenance, item unavailable."
              required
              rows={3}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsRejectOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}

      <OrderDetailModal order={order} isOpen={isDetailOpen} onClose={() => setIsDetailOpen(false)} />
    </>
  );
};
