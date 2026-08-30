import React from 'react';
import { LucideIcon, Utensils, ShoppingBag, Heart, Bell, Search, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  iconType?: 'food' | 'cart' | 'orders' | 'favorites' | 'notifications' | 'search' | 'alert';
  customIcon?: LucideIcon;
  actionText?: string;
  actionLink?: string;
  onActionClick?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  iconType = 'food',
  customIcon,
  actionText,
  actionLink,
  onActionClick,
  className = '',
}) => {
  let IconComponent = customIcon;

  if (!IconComponent) {
    switch (iconType) {
      case 'orders':
      case 'cart':
        IconComponent = ShoppingBag;
        break;
      case 'favorites':
        IconComponent = Heart;
        break;
      case 'notifications':
        IconComponent = Bell;
        break;
      case 'search':
        IconComponent = Search;
        break;
      case 'alert':
        IconComponent = AlertCircle;
        break;
      case 'food':
      default:
        IconComponent = Utensils;
        break;
    }
  }

  return (
    <div
      className={`flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-900/80 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4 shadow-sm">
        <IconComponent className="w-7 h-7" />
      </div>

      <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-1 leading-relaxed">
        {description}
      </p>

      {(actionText && (actionLink || onActionClick)) && (
        <div className="mt-5">
          {actionLink ? (
            <Link
              to={actionLink}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
            >
              {actionText}
            </Link>
          ) : (
            <button
              onClick={onActionClick}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
            >
              {actionText}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
