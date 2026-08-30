import React from 'react';
import { Plus, Minus } from 'lucide-react';

interface PortionSelectorProps {
  quantity: number;
  max?: number;
  min?: number;
  onChange: (qty: number) => void;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}

export const PortionSelector: React.FC<PortionSelectorProps> = ({
  quantity,
  max = 99,
  min = 0,
  onChange,
  size = 'md',
  disabled = false,
}) => {
  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity > min && !disabled) {
      onChange(quantity - 1);
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (quantity < max && !disabled) {
      onChange(quantity + 1);
    }
  };

  const sizeClasses = {
    sm: 'h-7 text-xs px-1',
    md: 'h-8 text-xs px-1.5',
    lg: 'h-10 text-sm px-2',
  }[size];

  const btnSize = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
  }[size];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/90 shadow-inner ${sizeClasses} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      <button
        type="button"
        disabled={disabled || quantity <= min}
        onClick={handleDecrement}
        className={`rounded-lg flex items-center justify-center bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 shadow-sm hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all ${btnSize}`}
        aria-label="Decrease quantity"
      >
        <Minus className="w-3 h-3" />
      </button>

      <span className="font-extrabold text-slate-900 dark:text-white min-w-[20px] text-center">
        {quantity}
      </span>

      <button
        type="button"
        disabled={disabled || quantity >= max}
        onClick={handleIncrement}
        className={`rounded-lg flex items-center justify-center bg-brand-600 text-white shadow-sm hover:bg-brand-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all ${btnSize}`}
        aria-label="Increase quantity"
      >
        <Plus className="w-3 h-3" />
      </button>
    </div>
  );
};
