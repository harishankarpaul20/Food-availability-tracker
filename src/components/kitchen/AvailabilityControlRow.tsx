import React, { useState } from 'react';
import { FoodItem } from '../../types';
import { useFood } from '../../context/FoodContext';
import { useFoodAvailability } from '../../hooks/useFoodAvailability';
import { StatusBadge } from '../common/StatusBadge';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import {
  Plus,
  Minus,
  PlusCircle,
  Ban,
  CheckCircle2,
  Trash2,
  Clock,
  ChefHat,
} from 'lucide-react';
import { BatchRestockModal } from './BatchRestockModal';
import { WastageLogModal } from './WastageLogModal';

interface AvailabilityControlRowProps {
  food: FoodItem;
}

export const AvailabilityControlRow: React.FC<AvailabilityControlRowProps> = ({ food }) => {
  const { adjustPortions, toggleAvailabilityOverride, categories, setPreparingStatus } = useFood();
  const availability = useFoodAvailability(food, true);
  const { settings } = useSettings();

  const [isBatchOpen, setIsBatchOpen] = useState(false);
  const [isWastageOpen, setIsWastageOpen] = useState(false);

  const category = categories.find((c) => c.id === food.categoryId);

  return (
    <>
      <tr className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800/80 text-xs">
        {/* Item Info */}
        <td className="py-3.5 px-4">
          <div className="flex items-center gap-3">
            <img
              src={food.image}
              alt={food.name}
              className="w-11 h-11 rounded-xl object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="font-bold text-slate-900 dark:text-white truncate">{food.name}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {category?.name || 'General'} • {formatCurrency(food.price, settings.currencySymbol)}
              </p>
            </div>
          </div>
        </td>

        {/* Live Availability Badge */}
        <td className="py-3.5 px-4 whitespace-nowrap">
          <StatusBadge status={availability.status} customLabel={availability.badgeLabel} size="sm" />
        </td>

        {/* Portion Counter Stepper */}
        <td className="py-3.5 px-4 whitespace-nowrap">
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => adjustPortions(food.id, -1)}
              disabled={food.quantity <= 0}
              className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shadow-sm disabled:opacity-40"
              title="Decrease 1 portion"
            >
              <Minus className="w-3 h-3" />
            </button>

            <span className="font-mono font-extrabold text-slate-900 dark:text-white px-2 min-w-[28px] text-center">
              {food.quantity}
            </span>

            <button
              onClick={() => adjustPortions(food.id, 1)}
              className="w-6 h-6 rounded-lg bg-brand-600 text-white flex items-center justify-center shadow-sm hover:bg-brand-700"
              title="Increase 1 portion"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </td>

        {/* Prep Time */}
        <td className="py-3.5 px-4 whitespace-nowrap text-slate-600 dark:text-slate-300 font-semibold">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {food.preparationTimeMinutes} mins
          </span>
        </td>

        {/* Historical Stats */}
        <td className="py-3.5 px-4 whitespace-nowrap text-slate-500">
          <span>Sold: <strong>{food.soldQuantity || 0}</strong></span>
          <span className="mx-1">•</span>
          <span>Wasted: <strong>{food.wastedQuantity || 0}</strong></span>
        </td>

        {/* Quick Kitchen Action Buttons */}
        <td className="py-3.5 px-4 whitespace-nowrap text-right">
          <div className="flex items-center justify-end gap-1.5">
            {/* Add New Batch */}
            <button
              onClick={() => setIsBatchOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 hover:bg-orange-100 font-bold text-[11px] border border-orange-200 dark:border-orange-800"
              title="Restock fresh batch"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Batch</span>
            </button>

            {/* Toggle Sold Out / Available */}
            {food.quantity > 0 ? (
              <button
                onClick={() => adjustPortions(food.id, -food.quantity)}
                className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 transition-colors"
                title="Mark Sold Out Immediately"
              >
                <Ban className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => adjustPortions(food.id, 10)}
                className="p-1.5 rounded-xl text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 transition-colors"
                title="Quick Restock (+10)"
              >
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}

            {/* Log Wastage */}
            <button
              onClick={() => setIsWastageOpen(true)}
              className="p-1.5 rounded-xl text-slate-400 hover:text-rose-500 transition-colors"
              title="Log Food Waste"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </td>
      </tr>

      {/* Batch Restock Modal */}
      <BatchRestockModal
        food={food}
        isOpen={isBatchOpen}
        onClose={() => setIsBatchOpen(false)}
      />

      {/* Wastage Log Modal */}
      <WastageLogModal
        food={food}
        isOpen={isWastageOpen}
        onClose={() => setIsWastageOpen(false)}
      />
    </>
  );
};
