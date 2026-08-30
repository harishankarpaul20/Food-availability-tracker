import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { FoodSearchBar } from '../../components/food/FoodSearchBar';
import { FoodFilterBar } from '../../components/food/FoodFilterBar';
import { FoodGrid } from '../../components/food/FoodGrid';
import { DoorOpen, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MenuPage: React.FC = () => {
  const { filteredFoods, foods } = useFood();
  const { currentRoomNumber } = useAuth();
  const { settings } = useSettings();

  return (
    <div className="space-y-6">
      {/* MENU HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-md bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 text-xs font-bold border border-brand-200 dark:border-brand-800">
              Live Room Dining
            </span>
            <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
              <DoorOpen className="w-3.5 h-3.5 text-brand-600" />
              <span>Room {currentRoomNumber || '205'}</span>
            </span>
          </div>

          <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
            Today's Food Menu & Availability
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time portions updated live by the hotel kitchen staff.
          </p>
        </div>

        <Link
          to="/guest/what-to-order"
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold shadow-md shadow-amber-500/20 transition-all hover:scale-105"
        >
          <Sparkles className="w-4 h-4 fill-slate-950" />
          <span>What to Order? (Bulk Selector)</span>
        </Link>
      </div>

      {/* SEARCH BAR */}
      <FoodSearchBar />

      {/* CATEGORY TABS & FILTER CONTROLS */}
      <FoodFilterBar totalCount={filteredFoods.length} />

      {/* FOOD ITEMS GRID */}
      <FoodGrid
        foods={filteredFoods}
        emptyTitle="No dishes match your filter"
        emptyDescription="Try clearing some dietary filters or searching for another delicious culinary item."
      />
    </div>
  );
};
