import React, { useState } from 'react';
import { FoodItem, WastageReason } from '../../types';
import { wastageService } from '../../services/wastageService';
import { useFood } from '../../context/FoodContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { Trash2, X, AlertTriangle } from 'lucide-react';

interface WastageLogModalProps {
  food: FoodItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const WastageLogModal: React.FC<WastageLogModalProps> = ({ food, isOpen, onClose }) => {
  const { categories, refreshFoods } = useFood();
  const { currentUser } = useAuth();
  const { showToast } = useNotification();

  const [quantity, setQuantity] = useState<number>(1);
  const [reason, setReason] = useState<WastageReason>('OVERPREPARED');
  const [costPerPortion, setCostPerPortion] = useState<number>(
    food ? Math.round(food.price * 0.45) : 80
  );
  const [notes, setNotes] = useState<string>('');

  if (!isOpen || !food) return null;

  const category = categories.find((c) => c.id === food.categoryId);
  const totalCost = quantity * costPerPortion;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0) return;

    wastageService.logWastage({
      foodId: food.id,
      foodName: food.name,
      categoryName: category ? category.name : 'General',
      quantity,
      costPerPortion,
      totalCost,
      reason,
      notes,
      reportedBy: currentUser.name || 'Kitchen Staff',
      date: new Date().toISOString().split('T')[0],
    });

    refreshFoods();
    showToast(
      'Wastage Recorded',
      `Logged ${quantity} portions of ${food.name} (₹${totalCost} loss).`,
      'INFO'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 border border-rose-200 dark:border-rose-800">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Log Food Wastage</h3>
              <p className="text-xs text-slate-400">Track kitchen efficiency & waste cost</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center gap-3">
            <img src={food.image} alt={food.name} className="w-12 h-12 rounded-xl object-cover" />
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{food.name}</p>
              <p className="text-[11px] text-slate-400">Current Stock: {food.quantity} portions</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Wasted Portions
              </label>
              <input
                type="number"
                min="1"
                max={Math.max(1, food.quantity + 20)}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Cost / Portion (₹)
              </label>
              <input
                type="number"
                min="10"
                value={costPerPortion}
                onChange={(e) => setCostPerPortion(Number(e.target.value))}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Primary Reason for Waste
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as WastageReason)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-semibold"
            >
              <option value="OVERPREPARED">Overprepared during service</option>
              <option value="EXPIRED">Shelf-life expired</option>
              <option value="DAMAGED">Accidental spill or physical damage</option>
              <option value="CUSTOMER_CANCELLATION">Customer cancelled after prep</option>
              <option value="QUALITY_PROBLEM">Quality / Taste standard failure</option>
              <option value="OTHER">Other / Misc</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Internal Notes
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Excess cooked for breakfast buffet rush"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
            />
          </div>

          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 flex items-center justify-between text-xs">
            <span className="font-semibold text-rose-800 dark:text-rose-300">Total Wastage Loss:</span>
            <span className="font-extrabold text-rose-900 dark:text-rose-200 text-sm">₹{totalCost}</span>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md"
            >
              Record Wastage
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
