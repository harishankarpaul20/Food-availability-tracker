import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { analyticsService } from '../../services/analyticsService';
import { useSettings } from '../../context/SettingsContext';
import { formatCurrency } from '../../utils/formatters';

export const PopularFoodsChart: React.FC = () => {
  const { settings } = useSettings();
  const data = analyticsService.getMostPopularFoods(6);

  const colors = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="p-3 rounded-xl bg-slate-900 text-white shadow-xl text-xs space-y-1">
          <p className="font-bold">{item.name}</p>
          <p className="text-emerald-400 font-bold">
            Orders: {item.ordersCount} portions
          </p>
          <p className="text-amber-400">
            Revenue: {formatCurrency(item.revenue, settings.currencySymbol)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
      <div>
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Most Ordered Dishes
        </h3>
        <p className="text-xs text-slate-500">Top hotel dining favourites by order volume</p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 5, right: 20, left: 40, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" opacity={0.15} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#94a3b8" />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 10, fill: '#94a3b8' }}
              stroke="#94a3b8"
              width={100}
              tickFormatter={(v) => (v.length > 14 ? `${v.substring(0, 14)}...` : v)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="ordersCount" radius={[0, 8, 8, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
