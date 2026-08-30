import React, { useState } from 'react';
import { useFood } from '../../context/FoodContext';
import { FoodCard } from '../../components/food/FoodCard';
import { FoodDetailModal } from '../../components/food/FoodDetailModal';
import { EmptyState } from '../../components/common/EmptyState';
import { FoodItem } from '../../types';
import { Heart } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const { foods, favorites } = useFood();
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  const favoriteFoods = foods.filter((f) => favorites.includes(f.id));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
          <span className="text-xs font-bold uppercase tracking-wider text-rose-500">
            Bookmarked Dishes
          </span>
        </div>
        <h1 className="font-serif font-black text-2xl sm:text-3xl text-slate-900 dark:text-white">
          My Favorite Dishes
        </h1>
        <p className="text-xs text-slate-500 mt-0.5">
          Quickly access and order the dishes you love most with real-time portion availability.
        </p>
      </div>

      {favoriteFoods.length === 0 ? (
        <EmptyState
          title="No favorites saved yet"
          description="Click the heart icon on any food card in our menu to save it here for fast reordering."
          iconType="favorites"
          actionText="Browse Food Menu"
          actionLink="/guest/menu"
          className="py-16"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onOpenDetails={(f) => setSelectedFood(f)}
            />
          ))}
        </div>
      )}

      <FoodDetailModal
        food={selectedFood}
        isOpen={!!selectedFood}
        onClose={() => setSelectedFood(null)}
      />
    </div>
  );
};
