import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { AvailabilityControlRow } from '../../components/kitchen/AvailabilityControlRow';
import { FoodSearchBar } from '../../components/food/FoodSearchBar';
import { FoodAvailabilityStatus } from '../../types';
import { UtensilsCrossed, PlusCircle, Search, Filter } from 'lucide-react';

export const KitchenAvailabilityPage: React.FC = () => {
  const { foods, categories } = useFood();

  const [search, setSearch] = useState<string>('');
  const [selectedCat, setSelectedCat] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');

  const filteredFoods = foods.filter((f) => {
    if (selectedCat !== 'ALL' && f.categoryId !== selectedCat) return false;
    if (search.trim() && !f.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedStatus === 'LOW_STOCK' && (f.quantity > (f.lowStockThreshold || 5) || f.quantity <= 0)) return false;
    if (selectedStatus === 'SOLD_OUT' && f.quantity > 0) return false;
    if (selectedStatus === 'AVAILABLE' && f.quantity <= (f.lowStockThreshold || 5)) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Food Availability & Portion Control
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage remaining stock, log new cooked batches, and toggle sold-out overrides live.
          </p>
        </div>
      </div>

      {/* FILTER & SEARCH ROW */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dish name to adjust portions..."
            className="w-full pl-10 pr-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white"
          />
        </div>

        {/* Category Filter */}
        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="w-full md:w-48 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="w-full md:w-48 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold"
        >
          <option value="ALL">All Availability States</option>
          <option value="AVAILABLE">🟢 Available Only</option>
          <option value="LOW_STOCK">🟡 Low Stock (≤ 5)</option>
          <option value="SOLD_OUT">🔴 Sold Out (0 left)</option>
        </select>
      </div>

      {/* AVAILABILITY MANAGEMENT TABLE */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Dish Details</th>
                <th className="py-3 px-4">Live Status</th>
                <th className="py-3 px-4">Current Portions</th>
                <th className="py-3 px-4">Prep Time</th>
                <th className="py-3 px-4">Sold/Wasted</th>
                <th className="py-3 px-4 text-right">Quick Restock / Wastage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {filteredFoods.map((food) => (
                <AvailabilityControlRow key={food.id} food={food} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
