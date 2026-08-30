import React from 'react';
import { Flame } from 'lucide-react';
import { SpiceLevel } from '../../types';

interface SpiceMeterProps {
  level: SpiceLevel;
  showLabel?: boolean;
}

export const SpiceMeter: React.FC<SpiceMeterProps> = ({ level, showLabel = false }) => {
  if (level === 0) return null;

  const labels = ['Mild', 'Medium', 'Hot/Spicy'];
  const label = labels[level - 1] || 'Spicy';

  return (
    <div className="inline-flex items-center gap-1" title={`Spice Level: ${label}`}>
      <div className="flex items-center">
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="w-3.5 h-3.5 text-rose-500 fill-rose-500 -ml-1 first:ml-0" />
        ))}
      </div>
      {showLabel && (
        <span className="text-[10px] font-semibold text-rose-600 dark:text-rose-400">
          {label}
        </span>
      )}
    </div>
  );
};
