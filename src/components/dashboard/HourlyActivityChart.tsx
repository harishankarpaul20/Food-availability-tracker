import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { analyticsService } from '../../services/analyticsService';

export const HourlyActivityChart: React.FC = () => {
  const data = analyticsService.getHourlyActivityData();

  return (
    <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
      <div>
        <h3 className="font-serif font-bold text-base text-slate-900 dark:text-white">
          Peak Ordering Hours
        </h3>
        <p className="text-xs text-slate-500">Hourly guest room dining traffic</p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
            <XAxis dataKey="hour" tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#94a3b8" />
            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                borderRadius: '12px',
                border: 'none',
                color: '#fff',
                fontSize: '12px',
              }}
            />
            <Bar dataKey="orders" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
