import React, { useState } from 'react';
import { FoodItem } from '../../types';
import { useFood } from '../../context/FoodContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { ChefHat, X, PlusCircle, Clock } from 'lucide-react';

interface BatchRestockModalProps {
  food: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const BatchRestockModal: React.FC<BatchRestockModalProps> = ({ food, isOpen, onClose }) => {
  const { addNewBatch } = useFood();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();

  const [batchQty, setBatchQty] = useState<number>(20);
  const [prepMinutes, setPrepMinutes] = useState<number>(food?.preparationTimeMinutes || 25);
  const [notes, setNotes] = useState<string>('');

  if (!isOpen || !food) return null;

  const handleSaveBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (batchQty <= 0) return;

    addNewBatch(
      food.id,
      batchQty,
      prepMinutes,
      currentUser.name || 'Executive Chef',
      notes || 'Fresh batch prepared'
    );

    showToast(
      'Batch Added Successfully',
      `Restocked ${batchQty} portions of ${food.name}. Live status is now Available 🟢.`,
      'SUCCESS'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-50 dark:bg-orange-950 text-orange-600 border border-orange-200 dark:border-orange-800">
              <ChefHat className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Add Food Batch</h3>
              <p className="text-xs text-slate-400">Restock freshly cooked portions</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSaveBatch} className="mt-4 space-y-4">
          {/* Target Dish Preview */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <img
              src={food.image}
              alt={food.name}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{food.name}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Current in stock: <strong>{food.quantity} portions</strong>
              </p>
            </div>
          </div>

          {/* New Batch Quantity */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              New Batch Quantity (Portions to add)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="200"
                value={batchQty}
                onChange={(e) => setBatchQty(Number(e.target.value))}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm font-extrabold text-slate-900 dark:text-white"
              />
              <span className="text-xs font-semibold text-slate-400 whitespace-nowrap">
                New Total: {food.quantity + batchQty}
              </span>
            </div>
          </div>

          {/* Cooking / Preparation Time */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Preparation Time (Minutes)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Clock className="w-4 h-4" />
              </div>
              <input
                type="number"
                min="5"
                max="120"
                value={prepMinutes}
                onChange={(e) => setPrepMinutes(Number(e.target.value))}
                required
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Chef notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Batch Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Afternoon fresh dum batch, extra saffron aroma"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Save & Restock Batch</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
