import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import {
  SlidersHorizontal,
  RotateCcw,
  Coffee,
  Utensils,
  Flame,
  Soup,
  Pizza,
  Sandwich,
  Cake,
  GlassWater,
  Salad,
  Moon,
  Sparkles,
  Award,
  ChevronDown,
  Check,
} from 'lucide-react';

interface FoodFilterBarProps {
  totalCount: number;
}

const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  Coffee: Coffee,
  Utensils: Utensils,
  Flame: Flame,
  Soup: Soup,
  Pizza: Pizza,
  Sandwich: Sandwich,
  Cake: Cake,
  GlassWater: GlassWater,
  Salad: Salad,
  Moon: Moon,
  Award: Award,
};

export const FoodFilterBar: React.FC<FoodFilterBarProps> = ({ totalCount }) => {
  const { categories, filterState, setFilterState, resetFilters } = useFood();
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const activeCategories = categories.filter((c) => c.isActive);

  return (
    <div className="w-full space-y-4">
      {/* 1. HORIZONTAL CATEGORY PILLS BAR (Section 15) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* 'ALL' category tab */}
        <button
          onClick={() => setFilterState((prev) => ({ ...prev, selectedCategory: 'ALL' }))}
          className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
            filterState.selectedCategory === 'ALL'
              ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25 scale-105'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>All Foods</span>
        </button>

        {/* Dynamic Category Tabs */}
        {activeCategories.map((cat) => {
          const isSelected = filterState.selectedCategory === cat.id;
          const IconComponent = CATEGORY_ICON_MAP[cat.iconName] || Utensils;

          return (
            <button
              key={cat.id}
              onClick={() => setFilterState((prev) => ({ ...prev, selectedCategory: cat.id }))}
              className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/25 scale-105'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* 2. SECONDARY FILTER CHIPS & SORT BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        {/* Left: Quick Dietary & Availability Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Available Now Quick Chip */}
          <button
            onClick={() =>
              setFilterState((prev) => ({
                ...prev,
                availabilityFilter: prev.availabilityFilter === 'AVAILABLE_NOW' ? 'ALL' : 'AVAILABLE_NOW',
              }))
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterState.availabilityFilter === 'AVAILABLE_NOW'
                ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            🟢 Available Now
          </button>

          {/* Low Stock Quick Chip */}
          <button
            onClick={() =>
              setFilterState((prev) => ({
                ...prev,
                availabilityFilter: prev.availabilityFilter === 'LOW_STOCK' ? 'ALL' : 'LOW_STOCK',
              }))
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterState.availabilityFilter === 'LOW_STOCK'
                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            🟡 Few Left
          </button>

          {/* Veg Only */}
          <button
            onClick={() =>
              setFilterState((prev) => ({
                ...prev,
                dietaryFilter: prev.dietaryFilter === 'VEG_ONLY' ? 'ALL' : 'VEG_ONLY',
              }))
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterState.dietaryFilter === 'VEG_ONLY'
                ? 'bg-green-600 text-white border-green-600 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            🌱 Veg Only
          </button>

          {/* Non-Veg Only */}
          <button
            onClick={() =>
              setFilterState((prev) => ({
                ...prev,
                dietaryFilter: prev.dietaryFilter === 'NON_VEG_ONLY' ? 'ALL' : 'NON_VEG_ONLY',
              }))
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterState.dietaryFilter === 'NON_VEG_ONLY'
                ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            🍗 Non-Veg
          </button>

          {/* Advanced Filters Button Toggle */}
          <button
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              showAdvancedFilters
                ? 'bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-300 border-brand-300 dark:border-brand-800'
                : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>More Filters</span>
          </button>
        </div>

        {/* Right: Results Count & Sort Dropdown */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {totalCount} {totalCount === 1 ? 'food' : 'foods'} found
          </span>

          <select
            value={filterState.sortBy}
            onChange={(e) =>
              setFilterState((prev) => ({
                ...prev,
                sortBy: e.target.value as any,
              }))
            }
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer"
          >
            <option value="FEATURED">Featured & Recommended</option>
            <option value="MOST_ORDERED">Most Ordered</option>
            <option value="RATING_DESC">Highest Rated</option>
            <option value="PRICE_ASC">Price: Low to High</option>
            <option value="PRICE_DESC">Price: High to Low</option>
            <option value="PREP_TIME_ASC">Fastest Preparation</option>
            <option value="NEWEST">Newest Additions</option>
          </select>
        </div>
      </div>

      {/* 3. EXPANDABLE ADVANCED FILTER DRAWER */}
      {showAdvancedFilters && (
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg grid grid-cols-1 sm:grid-cols-3 gap-6 animate-in slide-in-from-top-2 duration-150">
          {/* Max Price Slider */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              <span>Max Price</span>
              <span className="text-brand-600 dark:text-brand-400">₹{filterState.maxPrice}</span>
            </div>
            <input
              type="range"
              min="50"
              max="1000"
              step="50"
              value={filterState.maxPrice}
              onChange={(e) => setFilterState((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
              className="w-full accent-brand-600"
            />
          </div>

          {/* Max Prep Time */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              <span>Max Cooking Time</span>
              <span className="text-brand-600 dark:text-brand-400">{filterState.maxPrepTime} mins</span>
            </div>
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={filterState.maxPrepTime}
              onChange={(e) => setFilterState((prev) => ({ ...prev, maxPrepTime: Number(e.target.value) }))}
              className="w-full accent-brand-600"
            />
          </div>

          {/* Min Rating & Reset */}
          <div className="flex items-end justify-between gap-3">
            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Minimum Rating
              </label>
              <select
                value={filterState.minRating}
                onChange={(e) => setFilterState((prev) => ({ ...prev, minRating: Number(e.target.value) }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <option value="0">All Ratings</option>
                <option value="4.5">⭐ 4.5 & above</option>
                <option value="4.0">⭐ 4.0 & above</option>
                <option value="3.5">⭐ 3.5 & above</option>
              </select>
            </div>

            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 h-[38px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
