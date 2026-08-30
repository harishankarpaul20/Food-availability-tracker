import React from 'react';
import { useKitchenMetrics } from '../../hooks/useKitchenMetrics';
import { useSettings } from '../../context/SettingsContext';
import { KitchenLoadGauge } from './KitchenLoadGauge';
import {
  BellRing,
  ChefHat,
  PackageCheck,
  AlertTriangle,
  Clock,
  CheckCircle,
} from 'lucide-react';

export const KitchenStatsBar: React.FC = () => {
  const metrics = useKitchenMetrics();
  const { settings, toggleKitchenAcceptingOrders } = useSettings();

  return (
    <div className="space-y-4">
      {/* KITCHEN CONTROLS & LIVE METRICS BAR */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Metric 1: New Orders */}
        <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/80 space-y-1">
          <div className="flex items-center justify-between text-blue-700 dark:text-blue-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">New Orders</span>
            <BellRing className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-blue-900 dark:text-blue-100">
            {metrics.newOrdersCount}
          </p>
        </div>

        {/* Metric 2: Accepted */}
        <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-800/80 space-y-1">
          <div className="flex items-center justify-between text-indigo-700 dark:text-indigo-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Accepted</span>
            <Clock className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-indigo-900 dark:text-indigo-100">
            {metrics.acceptedCount}
          </p>
        </div>

        {/* Metric 3: Preparing */}
        <div className="p-4 rounded-2xl bg-orange-50/70 dark:bg-orange-950/40 border border-orange-200/80 dark:border-orange-800/80 space-y-1">
          <div className="flex items-center justify-between text-orange-700 dark:text-orange-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Cooking</span>
            <ChefHat className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-orange-900 dark:text-orange-100">
            {metrics.preparingCount}
          </p>
        </div>

        {/* Metric 4: Ready for Delivery */}
        <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800/80 space-y-1">
          <div className="flex items-center justify-between text-teal-700 dark:text-teal-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Ready Pickup</span>
            <PackageCheck className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-teal-900 dark:text-teal-100">
            {metrics.readyCount}
          </p>
        </div>

        {/* Metric 5: Delayed Orders */}
        <div className="p-4 rounded-2xl bg-rose-50/70 dark:bg-rose-950/40 border border-rose-200/80 dark:border-rose-800/80 space-y-1">
          <div className="flex items-center justify-between text-rose-700 dark:text-rose-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Delayed (&gt;30m)</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-rose-900 dark:text-rose-100">
            {metrics.delayedCount}
          </p>
        </div>

        {/* Metric 6: Low Stock Food Alerts */}
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/80 space-y-1">
          <div className="flex items-center justify-between text-amber-700 dark:text-amber-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Low Stock Foods</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <p className="text-2xl font-black text-amber-900 dark:text-amber-100">
            {metrics.lowStockItemsCount}
          </p>
        </div>
      </div>

      {/* KITCHEN STATUS MASTER TOGGLE & LOAD GAUGE */}
      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div
            className={`p-2.5 rounded-xl border ${
              settings.isAcceptingOrders
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400'
                : 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white">
              Kitchen Operational Status: {settings.isAcceptingOrders ? 'Accepting Orders' : 'Orders Paused'}
            </h4>
            <p className="text-[11px] text-slate-500">
              {settings.isAcceptingOrders
                ? 'Guests can currently order directly to room.'
                : 'Guests are informed orders are temporarily paused.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
          <div className="w-48 hidden md:block">
            <KitchenLoadGauge percentage={metrics.workloadPercentage} />
          </div>

          <button
            onClick={() => toggleKitchenAcceptingOrders(!settings.isAcceptingOrders)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              settings.isAcceptingOrders
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/20'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
            }`}
          >
            {settings.isAcceptingOrders ? 'Pause Kitchen Orders' : 'Resume Accepting Orders'}
          </button>
        </div>
      </div>
    </div>
  );
};
