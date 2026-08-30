import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { OrderCard } from '../../components/orders/OrderCard';
import { EmptyState } from '../../components/common/EmptyState';
import { OrderStatus } from '../../types';
import { ShoppingBag, DoorOpen, Plus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const OrderHistoryPage: React.FC = () => {
  const { guestOrders } = useOrder();
  const { currentRoomNumber } = useAuth();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'DELIVERED' | 'CANCELLED'>('ALL');

  const filteredOrders = guestOrders.filter((order) => {
    if (statusFilter === 'ACTIVE') {
      return ['SUBMITTED', 'ACCEPTED', 'PREPARING', 'READY', 'OUT_FOR_DELIVERY'].includes(
        order.orderStatus
      );
    }
    if (statusFilter === 'DELIVERED') {
      return order.orderStatus === 'DELIVERED';
    }
    if (statusFilter === 'CANCELLED') {
      return order.orderStatus === 'CANCELLED' || order.orderStatus === 'REJECTED';
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
              <DoorOpen className="w-3.5 h-3.5 text-brand-600" />
              <span>Room {currentRoomNumber || '205'} Dining Ledger</span>
            </span>
          </div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            My Orders & Room History
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Track active room orders, reorder past favourites in 1-click, and review dishes.
          </p>
        </div>

        <Link
          to="/guest/menu"
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>New Room Order</span>
        </Link>
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm max-w-md">
        <button
          onClick={() => setStatusFilter('ALL')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
            statusFilter === 'ALL'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          All ({guestOrders.length})
        </button>

        <button
          onClick={() => setStatusFilter('ACTIVE')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
            statusFilter === 'ACTIVE'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setStatusFilter('DELIVERED')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
            statusFilter === 'DELIVERED'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Delivered
        </button>

        <button
          onClick={() => setStatusFilter('CANCELLED')}
          className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
            statusFilter === 'CANCELLED'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          Cancelled
        </button>
      </div>

      {/* ORDERS LIST */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No orders found"
          description="You don't have any past orders matching this filter."
          iconType="cart"
          actionText="Browse Available Menu"
          actionLink="/guest/menu"
          className="py-12"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onTrackClick={(id) => navigate(`/guest/orders/${id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
