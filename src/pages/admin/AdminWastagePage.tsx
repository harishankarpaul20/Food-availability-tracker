import React from 'react';
import { wastageService } from '../../services/wastageService';
import { useSettings } from '../../context/SettingsContext';
import { formatCurrency } from '../../utils/formatters';
import { Trash2, AlertTriangle, TrendingDown } from 'lucide-react';

export const AdminWastagePage: React.FC = () => {
  const { settings } = useSettings();
  const records = wastageService.getWastageRecords();
  const totalCost = wastageService.getTotalWastageCost();
  const summaryByReason = wastageService.getWastageSummaryByReason();

  return (
    <div className="space-y-6 pb-16">
      <div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Food Wastage & Loss Analytics
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Audit financial loss from overpreparation, expired items, and kitchen portion yield.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
            Total Waste Loss
          </span>
          <p className="text-3xl font-black text-rose-900 dark:text-rose-100">
            {formatCurrency(totalCost, settings.currencySymbol)}
          </p>
          <p className="text-xs text-rose-600/80">From {records.length} logged incidents</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Cost / Incident Average
          </span>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {formatCurrency(
              records.length ? Math.round(totalCost / records.length) : 0,
              settings.currencySymbol
            )}
          </p>
          <p className="text-xs text-slate-500">Average monetary impact</p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
            Target Waste Margin
          </span>
          <p className="text-3xl font-black text-emerald-600">
            &lt; 2.5%
          </p>
          <p className="text-xs text-slate-500">Of total revenue</p>
        </div>
      </div>

      {/* REASONS BREAKDOWN */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Wastage Loss by Root Cause
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(summaryByReason).map(([reason, cost]) => (
            <div key={reason} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase">
                {reason.replace(/_/g, ' ')}
              </span>
              <p className="text-lg font-black text-slate-900 dark:text-white">
                {formatCurrency(cost as number, settings.currencySymbol)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* DETAILED LEDGER */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          All Food Wastage Records
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Dish</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Portions</th>
                <th className="py-3 px-4">Total Loss</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Reported By</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4 text-slate-400">{r.date}</td>
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">{r.foodName}</td>
                  <td className="py-3 px-4 text-slate-500">{r.categoryName}</td>
                  <td className="py-3 px-4 font-bold">{r.quantity}</td>
                  <td className="py-3 px-4 font-black text-rose-600">
                    {formatCurrency(r.totalCost, settings.currencySymbol)}
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                      {r.reason.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500">{r.reportedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
