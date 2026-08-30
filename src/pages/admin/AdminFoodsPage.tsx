import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { FoodItem } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DietaryBadge } from '../../components/food/DietaryBadge';
import { FoodFormModal } from '../../components/admin/FoodFormModal';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';
import { formatCurrency } from '../../utils/formatters';
import { useSettings } from '../../context/SettingsContext';
import { useNotification } from '../../context/NotificationContext';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Copy,
  Star,
  Clock,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

export const AdminFoodsPage: React.FC = () => {
  const { foods, categories, deleteFood, addFood } = useFood();
  const { settings } = useSettings();
  const { showToast } = useNotification();

  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [foodToEdit, setFoodToEdit] = useState<FoodItem | null>(null);
  const [foodToDelete, setFoodToDelete] = useState<FoodItem | null>(null);

  const filteredFoods = foods.filter((f) => {
    if (selectedCat !== 'ALL' && f.categoryId !== selectedCat) return false;
    if (search.trim() && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleDuplicate = (food: FoodItem) => {
    const duplicated = {
      ...food,
      name: `${food.name} (Copy)`,
      soldQuantity: 0,
      reservedQuantity: 0,
      wastedQuantity: 0,
    };
    delete (duplicated as any).id;
    addFood(duplicated as any);
    showToast('Food Duplicated', `Created a copy of ${food.name}.`, 'SUCCESS');
  };

  const handleConfirmDelete = () => {
    if (foodToDelete) {
      deleteFood(foodToDelete.id);
      showToast('Food Deleted', `${foodToDelete.name} removed from menu.`, 'SUCCESS');
      setFoodToDelete(null);
    }
  };

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Food Menu Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Master database of all {foods.length} hotel dishes, pricing, portions, and dietary classifications.
          </p>
        </div>

        <button
          onClick={() => {
            setFoodToEdit(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-md shadow-brand-600/20 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Dish</span>
        </button>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dish by name..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
          />
        </div>

        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="w-full md:w-56 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Categories ({foods.length})</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* FOODS TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Dish</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Price</th>
                <th className="py-3 px-4">Dietary</th>
                <th className="py-3 px-4">Portions In Stock</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredFoods.map((food) => {
                const category = categories.find((c) => c.id === food.categoryId);
                return (
                  <tr key={food.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{food.name}</span>
                            {food.featured && (
                              <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
                            )}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate max-w-xs">
                            {food.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300 font-semibold">
                      {category?.name || 'General'}
                    </td>

                    <td className="py-3 px-4 font-black text-slate-900 dark:text-white">
                      {formatCurrency(food.price, settings.currencySymbol)}
                    </td>

                    <td className="py-3 px-4">
                      <DietaryBadge type={food.dietary} size="sm" showLabel />
                    </td>

                    <td className="py-3 px-4 font-mono font-bold">
                      <span
                        className={
                          food.quantity <= (food.lowStockThreshold || 5)
                            ? 'text-rose-600 font-black'
                            : 'text-emerald-600'
                        }
                      >
                        {food.quantity} portions
                      </span>
                    </td>

                    <td className="py-3 px-4 text-slate-500">
                      <span className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <strong>{food.rating}</strong> ({food.reviewCount})
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleDuplicate(food)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                          title="Duplicate Dish"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => {
                            setFoodToEdit(food);
                            setIsFormOpen(true);
                          }}
                          className="p-1.5 text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/60 rounded-lg"
                          title="Edit Dish"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => setFoodToDelete(food)}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg"
                          title="Delete Dish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* FORM MODAL */}
      <FoodFormModal
        foodToEdit={foodToEdit}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setFoodToEdit(null);
        }}
      />

      {/* DELETE CONFIRMATION */}
      <ConfirmationModal
        isOpen={!!foodToDelete}
        title="Delete Food Item"
        message={`Are you sure you want to permanently delete "${foodToDelete?.name}" from the hotel food catalog?`}
        confirmLabel="Delete Food"
        isDestructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setFoodToDelete(null)}
      />
    </div>
  );
};
