import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { BatchRestockLog } from '../../types';
import { storageService } from '../../services/storageService';
import { formatDateTime } from '../../utils/formatters';
import { Layers, PlusCircle, PackageCheck, AlertTriangle, Clock } from 'lucide-react';
import { BatchRestockModal } from '../../components/kitchen/BatchRestockModal';

export const KitchenInventoryPage: React.FC = () => {
  const { foods } = useFood();
  const [selectedFoodForBatch, setSelectedFoodForBatch] = useState<(typeof foods)[0] | null>(null);

  const restockLogs: BatchRestockLog[] = storageService.getItem(
    storageService.KEYS.RESTOCK_LOGS,
    []
  );

  const totalPortionsInStock = foods.reduce((acc, f) => acc + f.quantity, 0);
  const lowStockCount = foods.filter((f) => f.quantity <= (f.lowStockThreshold || 5) && f.quantity > 0).length;
  const soldOutCount = foods.filter((f) => f.quantity <= 0).length;

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Kitchen Inventory & Batch Logs
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Audit batch cooking logs, low-stock alerts, and ingredient portion replenishment.
          </p>
        </div>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Total Ready Portions
          </span>
          <p className="text-3xl font-black text-brand-600 dark:text-brand-400">
            {totalPortionsInStock}
          </p>
          <p className="text-xs text-slate-500">Across {foods.length} food items</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">
            Low Stock Alerts (≤ 5)
          </span>
          <p className="text-3xl font-black text-amber-600 dark:text-amber-400">
            {lowStockCount}
          </p>
          <p className="text-xs text-slate-500">Require chef batch replenishment</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-500">
            Sold Out Dishes (0 left)
          </span>
          <p className="text-3xl font-black text-rose-600 dark:text-rose-400">
            {soldOutCount}
          </p>
          <p className="text-xs text-slate-500">Currently unavailable to guests</p>
        </div>
      </div>

      {/* RECENT BATCH RESTOCK LOGS TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Historical Batch Cooking Log
        </h3>

        {restockLogs.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center">
            No batch logs recorded yet. Add a new batch from the Availability page.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Dish Name</th>
                  <th className="py-3 px-4">Batch Qty Added</th>
                  <th className="py-3 px-4">Prep Time</th>
                  <th className="py-3 px-4">Prepared By</th>
                  <th className="py-3 px-4">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {restockLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 font-mono text-slate-400">
                      {formatDateTime(log.timestamp)}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {log.foodName}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-emerald-600">
                      +{log.batchQuantity || log.quantityAdded} portions
                    </td>
                    <td className="py-3 px-4 text-slate-500">
                      {log.preparationMinutes || log.preparationTimeMinutes} mins
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-700 dark:text-slate-300">
                      {log.chefName || log.addedBy}
                    </td>
                    <td className="py-3 px-4 text-slate-400 italic">
                      {log.notes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <BatchRestockModal
        food={selectedFoodForBatch}
        isOpen={!!selectedFoodForBatch}
        onClose={() => setSelectedFoodForBatch(null)}
      />
    </div>
  );
};
