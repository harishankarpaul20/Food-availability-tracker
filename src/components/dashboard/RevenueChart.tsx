import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { analyticsService } from '../../services/analyticsService';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';

export const RevenueChart: React.FC = () => {
  const [days, setDays] = useState<number>(7);
  const { settings } = useSettings();

  const data = analyticsService.getRevenueTrends(days);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-xl bg-slate-900 text-white shadow-xl text-xs space-y-1">
          <p className="font-bold text-slate-300">{label}</p>
          <p className="text-amber-400 font-extrabold">
            Revenue: {formatCurrency(payload[0].value, settings.currencySymbol)}
          </p>
          <p className="text-slate-400">
            Orders Placed: {payload[0].payload.orders}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
            Revenue & Order Trends
          </h3>
          <p className="text-xs text-slate-500">Live room service dining sales trajectory</p>
        </div>

        {/* Range Buttons */}
        <div className="flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
          <button
            onClick={() => setDays(7)}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              days === 7 ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm font-bold' : 'text-slate-500'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setDays(30)}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              days === 30 ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm font-bold' : 'text-slate-500'
            }`}
          >
            30 Days
          </button>
          <button
            onClick={() => setDays(90)}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              days === 90 ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm font-bold' : 'text-slate-500'
            }`}
          >
            3 Months
          </button>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#94a3b8" />
            <YAxis
              tick={{ fontSize: 11, fill: '#94a3b8' }}
              stroke="#94a3b8"
              tickFormatter={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#4f46e5"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#revenueGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
