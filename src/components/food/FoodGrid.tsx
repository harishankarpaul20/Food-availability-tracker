import React, { useState } from 'react';
import { FoodItem } from '../../types';
import { FoodCard } from './FoodCard';
import { FoodDetailModal } from './FoodDetailModal';
import { EmptyState } from '../common/EmptyState';

interface FoodGridProps {
  foods: FoodItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

export const FoodGrid: React.FC<FoodGridProps> = ({
  foods,
  emptyTitle = 'No foods match your criteria',
  emptyDescription = 'Try adjusting your search terms, categories, or dietary filters.',
  className = '',
}) => {
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);

  if (foods.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        iconType="food"
        className="my-8"
      />
    );
  }

  return (
    <>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${className}`}
      >
        {foods.map((food) => (
          <FoodCard
            key={food.id}
            food={food}
            onOpenDetails={(f) => setSelectedFood(f)}
          />
        ))}
      </div>

      <FoodDetailModal
        food={selectedFood}
        isOpen={!!selectedFood}
        onClose={() => setSelectedFood(null)}
      />
    </>
  );
};
