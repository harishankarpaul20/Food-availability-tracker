import React from 'react';
import { useOrder } from '../../context/OrderContext';
import { KitchenOrderCard } from '../../components/kitchen/KitchenOrderCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Clock, AlertTriangle, ChefHat } from 'lucide-react';

export const KitchenQueuePage: React.FC = () => {
  const { activeKitchenOrders } = useOrder();

  // Sort queue by oldest first (FIFO priority)
  const sortedQueue = [...activeKitchenOrders].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Kitchen Preparation Queue (FIFO)
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Priority-ordered culinary queue. Dishes at the top have been waiting the longest.
        </p>
      </div>

      {sortedQueue.length === 0 ? (
        <EmptyState
          title="Queue is empty"
          description="All incoming food orders have been prepared and delivered."
          iconType="food"
          className="py-16"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedQueue.map((order, idx) => (
            <div key={order.id} className="relative">
              <div className="absolute -top-3 -left-2 z-10 w-7 h-7 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black flex items-center justify-center shadow-md">
                #{idx + 1}
              </div>
              <KitchenOrderCard order={order} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
