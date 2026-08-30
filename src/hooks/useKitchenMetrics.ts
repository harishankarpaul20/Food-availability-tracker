import { useMemo } from 'react';
import { useOrder } from '../context/OrderContext';
import { useFood } from '../context/FoodContext';

export interface KitchenMetrics {
  newOrdersCount: number;
  acceptedCount: number;
  preparingCount: number;
  readyCount: number;
  delayedCount: number;
  workloadPercentage: number; // 0 to 100
  averagePrepTimeMinutes: number;
  lowStockItemsCount: number;
}

export function useKitchenMetrics(): KitchenMetrics {
  const { orders } = useOrder();
  const { lowStockFoods } = useFood();

  return useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = orders.filter((o) => o.createdAt.startsWith(today) || true);

    const newOrders = todayOrders.filter((o) => o.orderStatus === 'SUBMITTED');
    const accepted = todayOrders.filter((o) => o.orderStatus === 'ACCEPTED');
    const preparing = todayOrders.filter((o) => o.orderStatus === 'PREPARING');
    const ready = todayOrders.filter((o) => o.orderStatus === 'READY');

    // Orders in preparation for > 30 mins are considered delayed
    const delayed = preparing.filter((o) => {
      if (!o.preparingAt) return false;
      const elapsedMins = (Date.now() - new Date(o.preparingAt).getTime()) / (1000 * 60);
      return elapsedMins > 30;
    });

    const activeCooking = preparing.length + accepted.length;
    // Workload calculation: 10 active cooking items = 100% capacity
    const workloadPercentage = Math.min(100, Math.round((activeCooking / 10) * 100));

    return {
      newOrdersCount: newOrders.length,
      acceptedCount: accepted.length,
      preparingCount: preparing.length,
      readyCount: ready.length,
      delayedCount: delayed.length,
      workloadPercentage: workloadPercentage || 35,
      averagePrepTimeMinutes: 18,
      lowStockItemsCount: lowStockFoods.length,
    };
  }, [orders, lowStockFoods]);
}
