import React, { useState } from 'react';
import { useOrder } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { DeliveryOrderCard } from '../../components/delivery/DeliveryOrderCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Bike, CheckCircle2, DoorOpen, Clock, PackageCheck } from 'lucide-react';

export const DeliveryStaffPage: React.FC = () => {
  const { orders } = useOrder();
  const { currentUser } = useAuth();

  const [selectedFloor, setSelectedFloor] = useState<string>('ALL');

  // Filter orders for delivery staff: READY, OUT_FOR_DELIVERY, and recently DELIVERED
  const deliveryOrders = orders.filter((o) =>
    ['READY', 'OUT_FOR_DELIVERY', 'DELIVERED'].includes(o.orderStatus)
  );

  const readyToPickup = deliveryOrders.filter((o) => o.orderStatus === 'READY');
  const outForDelivery = deliveryOrders.filter((o) => o.orderStatus === 'OUT_FOR_DELIVERY');
  const deliveredToday = deliveryOrders.filter((o) => o.orderStatus === 'DELIVERED');

  const filteredOrders = deliveryOrders.filter((o) => {
    if (selectedFloor !== 'ALL' && o.floor !== Number(selectedFloor)) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 text-xs font-bold border border-purple-200 dark:border-purple-800 mb-1">
            <Bike className="w-3.5 h-3.5" />
            <span>Room Service Runner Panel</span>
          </div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Room Delivery Dispatch
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Logged in as <strong>{currentUser.name}</strong> • Pick up plated food from kitchen and deliver directly to guest rooms.
          </p>
        </div>

        {/* FLOOR SELECTOR FILTER */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Floor:</span>
          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold"
          >
            <option value="ALL">All Floors (1 - 4)</option>
            <option value="1">Floor 1</option>
            <option value="2">Floor 2</option>
            <option value="3">Floor 3</option>
            <option value="4">Floor 4 (VIP Suites)</option>
          </select>
        </div>
      </div>

      {/* KPI STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/80 space-y-1">
          <div className="flex items-center justify-between text-teal-700 dark:text-teal-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Ready for Pickup</span>
            <PackageCheck className="w-4 h-4" />
          </div>
          <p className="text-3xl font-black text-teal-900 dark:text-teal-100">
            {readyToPickup.length}
          </p>
          <p className="text-xs text-teal-600/80">Hot food waiting at kitchen counter</p>
        </div>

        <div className="p-5 rounded-3xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800/80 space-y-1">
          <div className="flex items-center justify-between text-purple-700 dark:text-purple-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Out for Delivery</span>
            <Bike className="w-4 h-4" />
          </div>
          <p className="text-3xl font-black text-purple-900 dark:text-purple-100">
            {outForDelivery.length}
          </p>
          <p className="text-xs text-purple-600/80">On the way to guest rooms</p>
        </div>

        <div className="p-5 rounded-3xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/80 space-y-1">
          <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Delivered Successfully</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-3xl font-black text-emerald-900 dark:text-emerald-100">
            {deliveredToday.length}
          </p>
          <p className="text-xs text-emerald-600/80">Delivered during shift</p>
        </div>
      </div>

      {/* DISPATCH CARDS GRID */}
      {filteredOrders.length === 0 ? (
        <EmptyState
          title="No pending deliveries"
          description="All ready orders have been delivered to guest rooms. New ready orders from the kitchen will appear here."
          iconType="orders"
          className="py-16"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOrders.map((order) => (
            <DeliveryOrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
