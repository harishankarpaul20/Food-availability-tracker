import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { KitchenOrderCard } from '../../components/kitchen/KitchenOrderCard';
import { OrderStatus } from '../../types';
import { EmptyState } from '../../components/common/EmptyState';
import { BellRing, Clock, ChefHat, PackageCheck, CheckCircle2 } from 'lucide-react';

export const KitchenOrdersPage: React.FC = () => {
  const { orders } = useOrder();

  const [activeTab, setActiveTab] = useState<'ALL' | OrderStatus>('ALL');

  const submittedOrders = orders.filter((o) => o.orderStatus === 'SUBMITTED');
  const acceptedOrders = orders.filter((o) => o.orderStatus === 'ACCEPTED');
  const preparingOrders = orders.filter((o) => o.orderStatus === 'PREPARING');
  const readyOrders = orders.filter((o) => o.orderStatus === 'READY');

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'ALL') return ['SUBMITTED', 'ACCEPTED', 'PREPARING', 'READY'].includes(o.orderStatus);
    return o.orderStatus === activeTab;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Live Kitchen Order Board
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time pipeline: Acknowledge orders, begin preparation, and notify room runners.
          </p>
        </div>

        {/* COLUMN COUNTER PILLS */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'ALL'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All Active ({submittedOrders.length + acceptedOrders.length + preparingOrders.length + readyOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('SUBMITTED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'SUBMITTED'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-blue-600 dark:text-blue-400'
            }`}
          >
            New ({submittedOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('PREPARING')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'PREPARING'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-orange-600 dark:text-orange-400'
            }`}
          >
            Cooking ({preparingOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('READY')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'READY'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-teal-600 dark:text-teal-400'
            }`}
          >
            Ready ({readyOrders.length})
          </button>
        </div>
      </div>

      {/* ORDERS GRID */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No orders in this stage"
          description="All incoming dishes in this status have been successfully processed."
          iconType="orders"
          className="py-16"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrders.map((order) => (
            <KitchenOrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
