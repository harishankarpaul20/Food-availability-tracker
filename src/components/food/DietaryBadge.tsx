import React from 'react';
import { DietaryType } from '../../types';

interface DietaryBadgeProps {
  type: DietaryType | string;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const DietaryBadge: React.FC<DietaryBadgeProps> = ({
  type,
  size = 'md',
  showLabel = false,
}) => {
  const isVeg = type === 'VEGETARIAN' || type === 'VEGAN';
  const isVegan = type === 'VEGAN';
  const isEgg = type === 'EGGETARIAN';

  let borderColor = 'border-green-600';
  let dotColor = 'bg-green-600';
  let label = 'Veg';

  if (isVegan) {
    borderColor = 'border-emerald-600';
    dotColor = 'bg-emerald-600';
    label = 'Vegan';
  } else if (isEgg) {
    borderColor = 'border-amber-600';
    dotColor = 'bg-amber-600';
    label = 'Egg';
  } else if (!isVeg) {
    borderColor = 'border-rose-600';
    dotColor = 'bg-rose-600';
    label = 'Non-Veg';
  }

  const boxSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2';

  return (
    <div className="inline-flex items-center gap-1.5" title={label}>
      <div
        className={`border-2 ${borderColor} rounded-sm flex items-center justify-center ${boxSize} bg-white dark:bg-slate-900 shrink-0`}
      >
        <div className={`rounded-full ${dotColor} ${dotSize}`} />
      </div>
      {showLabel && (
        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </span>
      )}
    </div>
  );
};
