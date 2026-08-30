import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { wastageService } from '../../services/wastageService';
import { WastageRecord, WastageReason } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import { Trash2, AlertTriangle, Plus, DollarSign, PieChart } from 'lucide-react';
import { WastageLogModal } from '../../components/kitchen/WastageLogModal';

export const KitchenWastagePage: React.FC = () => {
  const { foods } = useFood();
  const { settings } = useSettings();

  const [selectedFoodForWastage, setSelectedFoodForWastage] = useState<(typeof foods)[0] | null>(null);

  const wastageRecords = wastageService.getWastageRecords();
  const totalWastageLoss = wastageService.getTotalWastageCost();
  const totalWastedPortions = wastageRecords.reduce((acc, r) => acc + r.quantity, 0);

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Food Wastage Control & Cost Ledger
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Log overprepared portions, shelf-life expired ingredients, and monitor cost reduction.
          </p>
        </div>

        <button
          onClick={() => setSelectedFoodForWastage(foods[0])}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Log Food Waste</span>
        </button>
      </div>

      {/* KPI TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1">
          <div className="flex items-center justify-between text-rose-700 dark:text-rose-300">
            <span className="text-[11px] font-bold uppercase tracking-wider">Total Financial Loss</span>
            <DollarSign className="w-4 h-4" />
          </div>
          <p className="text-3xl font-black text-rose-900 dark:text-rose-100">
            {formatCurrency(totalWastageLoss, settings.currencySymbol)}
          </p>
          <p className="text-xs text-rose-600/80">From {wastageRecords.length} recorded incidents</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Wasted Portions
          </span>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {totalWastedPortions} portions
          </p>
          <p className="text-xs text-slate-500">Recorded across service shifts</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-amber-500">
            Primary Wastage Cause
          </span>
          <p className="text-2xl font-black text-amber-600 dark:text-amber-400">
            Overprepared
          </p>
          <p className="text-xs text-slate-500">Buffet & dinner service excess</p>
        </div>
      </div>

      {/* WASTAGE RECORDS TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Wastage Records History
        </h3>

        {wastageRecords.length === 0 ? (
          <p className="text-xs text-slate-500 py-8 text-center">
            No food wastage recorded. Great job keeping kitchen efficiency high!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Dish Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Total Loss</th>
                  <th className="py-3 px-4">Reason</th>
                  <th className="py-3 px-4">Reported By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {wastageRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-4 text-slate-400">{rec.date}</td>
                    <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                      {rec.foodName}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{rec.categoryName}</td>
                    <td className="py-3 px-4 font-extrabold text-rose-600">
                      {rec.quantity} portions
                    </td>
                    <td className="py-3 px-4 font-black text-rose-700 dark:text-rose-400">
                      {formatCurrency(rec.totalCost, settings.currencySymbol)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-semibold text-[10px]">
                        {rec.reason.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-500">{rec.reportedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <WastageLogModal
        food={selectedFoodForWastage}
        isOpen={!!selectedFoodForWastage}
        onClose={() => setSelectedFoodForWastage(null)}
      />
    </div>
  );
};
