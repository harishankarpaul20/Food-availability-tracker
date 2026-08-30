import React from 'react';
import { Order, OrderStatus } from '../../types';
import { formatDateTime } from '../../utils/formatters';
import {
  CheckCircle2,
  Clock,
  ChefHat,
  PackageCheck,
  Bike,
  Sparkles,
  XCircle,
} from 'lucide-react';

interface OrderTimelineProps {
  order: Order;
  layout?: 'vertical' | 'horizontal';
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({ order, layout = 'vertical' }) => {
  const STAGES: { status: OrderStatus; label: string; icon: React.ElementType; desc: string }[] = [
    { status: 'SUBMITTED', label: 'Order Submitted', icon: CheckCircle2, desc: 'Received in hotel kitchen system' },
    { status: 'ACCEPTED', label: 'Kitchen Accepted', icon: Clock, desc: 'Chef acknowledged order' },
    { status: 'PREPARING', label: 'Chef Preparing', icon: ChefHat, desc: 'Cooking fresh in kitchen' },
    { status: 'READY', label: 'Food Ready', icon: PackageCheck, desc: 'Plated and packaged for room service' },
    { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: Bike, desc: 'Room runner on the way to room' },
    { status: 'DELIVERED', label: 'Delivered', icon: Sparkles, desc: 'Delivered to guest room' },
  ];

  const getStatusIndex = (st: OrderStatus) => {
    return STAGES.findIndex((s) => s.status === st);
  };

  const currentIndex = getStatusIndex(order.orderStatus);
  const isCancelled = order.orderStatus === 'CANCELLED' || order.orderStatus === 'REJECTED';

  if (isCancelled) {
    return (
      <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-center space-y-1">
        <XCircle className="w-8 h-8 text-rose-500 mx-auto" />
        <h4 className="text-sm font-bold text-rose-700 dark:text-rose-300">Order {order.orderStatus}</h4>
        <p className="text-xs text-rose-600 dark:text-rose-400">
          {order.rejectionReason || 'This order was cancelled. Please contact reception if you have questions.'}
        </p>
      </div>
    );
  }

  if (layout === 'horizontal') {
    return (
      <div className="w-full py-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between min-w-[580px] relative px-4">
          {/* Background Connecting Line */}
          <div className="absolute top-5 left-10 right-10 h-0.5 bg-slate-200 dark:bg-slate-800 -z-0" />

          {/* Active Progress Line */}
          <div
            className="absolute top-5 left-10 h-0.5 bg-emerald-500 transition-all duration-500 -z-0"
            style={{
              width: `${(Math.max(0, currentIndex) / (STAGES.length - 1)) * 80}%`,
            }}
          />

          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isCompleted = idx <= currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div key={stage.status} className="flex flex-col items-center text-center z-10">
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20'
                      : isCurrent
                      ? 'bg-brand-600 text-white border-brand-600 animate-pulse'
                      : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[11px] font-bold mt-2 max-w-[80px] leading-tight ${
                    isCompleted ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Vertical Timeline Layout (Default)
  return (
    <div className="space-y-4 relative pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
      {STAGES.map((stage, idx) => {
        const Icon = stage.icon;
        const isCompleted = idx <= currentIndex;
        const isCurrent = idx === currentIndex;
        const timelineEvent = order.timeline.find((t) => t.status === stage.status);

        return (
          <div key={stage.status} className="relative group flex items-start gap-3">
            {/* Timeline Dot Icon */}
            <div
              className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center border transition-all ${
                isCompleted
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : isCurrent
                  ? 'bg-brand-600 text-white border-brand-600 animate-pulse'
                  : 'bg-white dark:bg-slate-900 text-slate-300 border-slate-300 dark:border-slate-700'
              }`}
            >
              <Icon className="w-2.5 h-2.5" />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4
                  className={`text-xs font-bold ${
                    isCompleted
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {stage.label}
                </h4>
                {timelineEvent && (
                  <span className="text-[10px] text-slate-400 font-medium">
                    {formatDateTime(timelineEvent.timestamp)}
                  </span>
                )}
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {timelineEvent?.note || stage.desc}
              </p>

              {timelineEvent?.performedBy && (
                <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold mt-0.5">
                  Handled by: {timelineEvent.performedBy}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
