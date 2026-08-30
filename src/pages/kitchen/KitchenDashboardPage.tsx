import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { useFood } from '../../context/FoodContext';
import { useAuth } from '../../context/AuthContext';
import { KitchenStatsBar } from '../../components/kitchen/KitchenStatsBar';
import { KitchenOrderCard } from '../../components/kitchen/KitchenOrderCard';
import { AvailabilityControlRow } from '../../components/kitchen/AvailabilityControlRow';
import { EmptyState } from '../../components/common/EmptyState';
import { Link } from 'react-router-dom';
import { ChefHat, ListOrdered, UtensilsCrossed, ArrowRight, PlusCircle, Sparkles } from 'lucide-react';

export const KitchenDashboardPage: React.FC = () => {
  const { activeKitchenOrders } = useOrder();
  const { foods, lowStockFoods, soldOutFoods } = useFood();
  const { currentUser } = useAuth();

  return (
    <div className="space-y-8 pb-16">
      {/* KITCHEN HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 text-xs font-bold border border-orange-200 dark:border-orange-800 mb-1">
            <ChefHat className="w-3.5 h-3.5" />
            <span>Executive Chef Operations Terminal</span>
          </div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            Kitchen Dashboard & Queue
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Logged in as <strong>{currentUser.name}</strong> • Real-time order pipeline and availability manager.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/kitchen/availability"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>Food Portions Manager</span>
          </Link>
          <Link
            to="/kitchen/orders"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-50"
          >
            <ListOrdered className="w-4 h-4" />
            <span>Live Orders Board</span>
          </Link>
        </div>
      </div>

      {/* KITCHEN STATS BAR & LOAD GAUGE */}
      <KitchenStatsBar />

      {/* ACTIVE ORDERS KANBAN ROW */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif font-bold text-lg text-slate-900 dark:text-white">
              Active Cooking Queue ({activeKitchenOrders.length})
            </h2>
            <p className="text-xs text-slate-500">Orders requiring immediate chef attention and preparation</p>
          </div>

          <Link
            to="/kitchen/orders"
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>View All Live Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {activeKitchenOrders.length === 0 ? (
          <EmptyState
            title="Kitchen queue is clear"
            description="No active orders pending in the kitchen right now. Fresh orders will alert you immediately."
            iconType="food"
            className="py-12"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeKitchenOrders.slice(0, 6).map((order) => (
              <KitchenOrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>

      {/* QUICK AVAILABILITY SUMMARY TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif font-bold text-base text-slate-900 dark:text-white">
              Portions & Availability Quick Control
            </h2>
            <p className="text-xs text-slate-500">
              Dishes with low stock (≤ 5 portions) or sold out requiring new batch preparation
            </p>
          </div>

          <Link
            to="/kitchen/availability"
            className="text-xs font-bold text-brand-600 dark:text-brand-400 hover:underline"
          >
            View Full Inventory ({foods.length} items) &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Dish Details</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Portions In Stock</th>
                <th className="py-3 px-4">Prep Time</th>
                <th className="py-3 px-4">Sales/Waste</th>
                <th className="py-3 px-4 text-right">Quick Restock Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {[...lowStockFoods, ...soldOutFoods].slice(0, 5).map((food) => (
                <AvailabilityControlRow key={food.id} food={food} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
