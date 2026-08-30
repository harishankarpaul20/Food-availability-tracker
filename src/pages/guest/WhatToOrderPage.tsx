import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { useNotification } from '../../context/NotificationContext';
import { useNavigate } from 'react-router-dom';
import { DietaryBadge } from '../../components/food/DietaryBadge';
import { StatusBadge } from '../../components/common/StatusBadge';
import { PortionSelector } from '../../components/food/PortionSelector';
import { formatCurrency } from '../../utils/formatters';
import { calculateFoodAvailability } from '../../utils/availabilityLogic';
import {
  Sparkles,
  DoorOpen,
  Clock,
  CheckSquare,
  Square,
  ArrowRight,
  ShoppingBag,
  Filter,
} from 'lucide-react';

export const WhatToOrderPage: React.FC = () => {
  const { foods, categories } = useFood();
  const { cartItems, addToCart, updateQuantity, removeFromCart, itemCount, total } = useCart();
  const { currentRoomNumber } = useAuth();
  const { settings } = useSettings();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [selectedCatId, setSelectedCatId] = useState<string>('ALL');

  // Filter only items that are currently orderable (Availability is orderable)
  const orderableFoods = foods.filter((f) => {
    const avail = calculateFoodAvailability(f, settings);
    if (!avail.isOrderable) return false;
    if (selectedCatId !== 'ALL' && f.categoryId !== selectedCatId) return false;
    return true;
  });

  const handleToggleItem = (food: (typeof foods)[0]) => {
    const existing = cartItems.find((ci) => ci.food.id === food.id);
    if (existing) {
      removeFromCart(food.id);
    } else {
      addToCart(food, 1);
      showToast('Item Selected', `Added 1x ${food.name} to order selection.`, 'SUCCESS');
    }
  };

  return (
    <div className="space-y-6 pb-28">
      {/* HEADER (Section 21) */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-brand-900 via-indigo-950 to-slate-900 text-white shadow-xl space-y-2">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fast Room Service Bulk Selector</span>
          </div>

          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1">
            <DoorOpen className="w-4 h-4 text-amber-400" />
            <span>Delivering to Room {currentRoomNumber || '205'}</span>
          </span>
        </div>

        <h1 className="font-serif font-black text-3xl sm:text-4xl tracking-tight text-white">
          What do you want to order?
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-normal">
          Select the food items you'd like to order for your room. Adjust portions with the stepper controls and proceed in 1-click.
        </p>
      </div>

      {/* CATEGORY FILTER CHIPS */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setSelectedCatId('ALL')}
          className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
            selectedCatId === 'ALL'
              ? 'bg-brand-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
          }`}
        >
          All Available ({orderableFoods.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCatId(c.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedCatId === c.id
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* INTERACTIVE SELECTION LIST (Section 22) */}
      <div className="space-y-3">
        {orderableFoods.map((food) => {
          const avail = calculateFoodAvailability(food, settings);
          const cartItem = cartItems.find((ci) => ci.food.id === food.id);
          const isSelected = !!cartItem;
          const currentQty = cartItem ? cartItem.quantity : 0;
          const category = categories.find((c) => c.id === food.categoryId);

          return (
            <div
              key={food.id}
              onClick={() => handleToggleItem(food)}
              className={`p-4 rounded-3xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none ${
                isSelected
                  ? 'bg-brand-50/70 dark:bg-brand-950/40 border-brand-500 shadow-md ring-1 ring-brand-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {/* Left Column: Checkbox, Image, Info */}
              <div className="flex items-center gap-3.5 min-w-0">
                {/* Selection Checkbox */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleItem(food);
                  }}
                  className="p-1 text-brand-600 dark:text-brand-400 shrink-0"
                >
                  {isSelected ? (
                    <CheckSquare className="w-6 h-6 fill-brand-600 text-white" />
                  ) : (
                    <Square className="w-6 h-6 text-slate-300 dark:text-slate-700" />
                  )}
                </button>

                {/* Food Image */}
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-sm"
                />

                {/* Food Name, Category, Availability */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <DietaryBadge type={food.dietary} size="sm" />
                    <span className="text-[10px] uppercase font-bold text-slate-400">
                      {category?.name || 'Dish'}
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-sm text-slate-900 dark:text-white truncate">
                    {food.name}
                  </h3>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {formatCurrency(food.price, settings.currencySymbol)}
                    </span>
                    <span className="text-slate-300 dark:text-slate-700">•</span>
                    <span
                      className={`text-[11px] font-bold ${
                        avail.status === 'LOW_STOCK'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {avail.status === 'LOW_STOCK' ? '🟡' : '🟢'} {avail.portionsLeft} portions left
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Quantity Stepper */}
              <div
                className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-slate-800"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-xs text-slate-400 flex items-center gap-1 sm:hidden font-medium">
                  <Clock className="w-3 h-3" /> ~{food.preparationTimeMinutes}m
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
                    Quantity:
                  </span>
                  <PortionSelector
                    quantity={currentQty}
                    min={0}
                    max={avail.portionsLeft}
                    onChange={(qty) => {
                      if (qty === 0) {
                        removeFromCart(food.id);
                      } else {
                        updateQuantity(food.id, qty);
                      }
                    }}
                    size="md"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
