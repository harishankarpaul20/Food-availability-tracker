import React, { useState } from 'react';
import { Order } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import { useFood } from '../../context/FoodContext';
import { useCart } from '../../context/CartContext';
import { OrderDetailModal } from './OrderDetailModal';
import { useNavigate } from 'react-router-dom';
import { DoorOpen, ArrowRight, RefreshCw, Eye, Star } from 'lucide-react';

interface OrderCardProps {
  order: Order;
  onTrackClick?: (orderId: string) => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onTrackClick }) => {
  const { settings } = useSettings();
  const { foods } = useFood();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const handleReorder = (e: React.MouseEvent) => {
    e.stopPropagation();
    order.items.forEach((item) => {
      const liveFood = foods.find((f) => f.id === item.foodId);
      if (liveFood && liveFood.quantity > 0) {
        addToCart(liveFood, item.quantity, item.specialInstructions);
      }
    });
    navigate('/guest/checkout');
  };

  return (
    <>
      <div
        onClick={() => setIsDetailOpen(true)}
        className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm hover:shadow-md hover:border-brand-500/40 transition-all cursor-pointer space-y-4 group"
      >
        {/* TOP ROW: Order ID, Room, Status */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-xs text-brand-600 dark:text-brand-400">
                {order.id}
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                <DoorOpen className="w-3.5 h-3.5" /> Room {order.roomNumber}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">{formatDateTime(order.createdAt)}</p>
          </div>

          <StatusBadge status={order.orderStatus} size="sm" />
        </div>

        {/* ITEMS PREVIEW THUMBNAILS & TEXT */}
        <div className="flex items-center gap-3 py-2 border-y border-slate-100 dark:border-slate-800/80">
          <div className="flex -space-x-3 overflow-hidden shrink-0">
            {order.items.slice(0, 3).map((item, idx) => (
              <img
                key={idx}
                src={item.image}
                alt={item.foodName}
                className="w-10 h-10 rounded-xl object-cover border-2 border-white dark:border-slate-900 shadow-sm"
              />
            ))}
            {order.items.length > 3 && (
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 text-[10px] font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center">
                +{order.items.length - 3}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
              {order.items.map((it) => `${it.foodName} (×${it.quantity})`).join(', ')}
            </p>
            <p className="text-[11px] text-slate-400">
              Total {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>

        {/* BOTTOM ROW: Total & Actions */}
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Grand Total</span>
            <span className="text-sm font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(order.total, settings.currencySymbol)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {['SUBMITTED', 'ACCEPTED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY'].includes(
              order.orderStatus
            ) ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (onTrackClick) onTrackClick(order.id);
                  else navigate(`/guest/orders/${order.id}`);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition-all"
              >
                <span>Track Live</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleReorder}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-brand-200 dark:border-brand-800 text-brand-600 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950 text-xs font-bold transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reorder</span>
              </button>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsDetailOpen(true);
              }}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="View Complete Details"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <OrderDetailModal
        order={order}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />
    </>
  );
};
