import React from 'react';

interface KitchenLoadGaugeProps {
  percentage: number; // 0-100
}

export const KitchenLoadGauge: React.FC<KitchenLoadGaugeProps> = ({ percentage }) => {
  let color = 'bg-emerald-500 text-emerald-600 dark:text-emerald-400';
  let label = 'Optimal Capacity';

  if (percentage > 85) {
    color = 'bg-rose-500 text-rose-600 dark:text-rose-400';
    label = 'Heavy Rush / Peak Load';
  } else if (percentage > 60) {
    color = 'bg-amber-500 text-amber-600 dark:text-amber-400';
    label = 'Moderate Kitchen Load';
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-slate-700 dark:text-slate-300">Kitchen Load</span>
        <span className="font-extrabold">{percentage}% ({label})</span>
      </div>

      <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color.split(' ')[0]}`}
          style={{ width: `${Math.min(100, percentage)}%` }}
        />
      </div>
    </div>
  );
};
