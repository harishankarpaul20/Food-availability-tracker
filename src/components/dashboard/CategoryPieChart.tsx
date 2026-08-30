import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { analyticsService } from '../../services/analyticsService';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';

export const CategoryPieChart: React.FC = () => {
  const { settings } = useSettings();
  const data = analyticsService.getCategorySalesDistribution();

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="p-3 rounded-xl bg-slate-900 text-white shadow-xl text-xs space-y-1">
          <p className="font-bold">{item.name}</p>
          <p className="text-amber-400 font-extrabold">
            Sales: {formatCurrency(item.value, settings.currencySymbol)}
          </p>
          <p className="text-slate-400">Total Orders: {item.ordersCount}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
      <div>
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Category Share
        </h3>
        <p className="text-xs text-slate-500">Sales breakdown by culinary category</p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
              layout="horizontal"
              align="center"
              verticalAlign="bottom"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
