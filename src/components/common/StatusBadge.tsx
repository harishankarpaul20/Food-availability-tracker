import React from 'react';
import { AvailabilityStatus, OrderStatus } from '../../types';

interface StatusBadgeProps {
  status: AvailabilityStatus | OrderStatus | string;
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
  className?: string;
  customLabel?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showDot = true,
  className = '',
  customLabel,
}) => {
  let label = customLabel || status;
  let colorClasses = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
  let dotColor = 'bg-slate-500';

  // Availability statuses
  switch (status) {
    case 'AVAILABLE':
      label = customLabel || 'Available';
      colorClasses = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      dotColor = 'bg-emerald-500';
      break;
    case 'LOW_STOCK':
      label = customLabel || 'Few Left';
      colorClasses = 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      dotColor = 'bg-amber-500 animate-pulse';
      break;
    case 'SOLD_OUT':
      label = customLabel || 'Sold Out';
      colorClasses = 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      dotColor = 'bg-rose-500';
      break;
    case 'PREPARING':
      label = customLabel || 'New Batch Preparing';
      colorClasses = 'bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300 border-orange-200 dark:border-orange-800';
      dotColor = 'bg-orange-500 animate-pulse';
      break;
    case 'TEMPORARILY_UNAVAILABLE':
      label = customLabel || 'Temporarily Unavailable';
      colorClasses = 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700';
      dotColor = 'bg-slate-500';
      break;
    case 'SCHEDULE_INACTIVE':
      label = customLabel || 'Hours Restricted';
      colorClasses = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
      dotColor = 'bg-indigo-500';
      break;

    // Order lifecycle statuses
    case 'SUBMITTED':
      label = customLabel || 'Order Received';
      colorClasses = 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      dotColor = 'bg-blue-500 animate-pulse';
      break;
    case 'ACCEPTED':
      label = customLabel || 'Kitchen Accepted';
      colorClasses = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800';
      dotColor = 'bg-indigo-500';
      break;
    case 'READY':
      label = customLabel || 'Food Ready';
      colorClasses = 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border-teal-200 dark:border-teal-800';
      dotColor = 'bg-teal-500';
      break;
    case 'OUT_FOR_DELIVERY':
      label = customLabel || 'Out for Delivery';
      colorClasses = 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      dotColor = 'bg-purple-500 animate-bounce';
      break;
    case 'DELIVERED':
      label = customLabel || 'Delivered';
      colorClasses = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      dotColor = 'bg-emerald-500';
      break;
    case 'CANCELLED':
    case 'REJECTED':
      label = customLabel || status;
      colorClasses = 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      dotColor = 'bg-rose-500';
      break;
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-medium',
    lg: 'px-3 py-1.5 text-sm font-medium',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border shadow-sm ${sizeClasses} ${colorClasses} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
};
