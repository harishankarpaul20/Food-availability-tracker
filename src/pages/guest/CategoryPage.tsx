import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFood } from '../../context/FoodContext';
import { FoodGrid } from '../../components/food/FoodGrid';
import { FoodFilterBar } from '../../components/food/FoodFilterBar';
import { ArrowLeft, Sparkles } from 'lucide-react';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { categories, foods, filteredFoods } = useFood();

  const category = categories.find((c) => c.id === categoryId || c.slug === categoryId);
  const categoryFoods = filteredFoods.filter((f) => f.categoryId === category?.id);

  if (!category) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">Category Not Found</h2>
        <Link to="/guest/menu" className="text-brand-600 font-bold hover:underline">
          &larr; Back to Food Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Category Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden h-48 sm:h-60 bg-slate-900 text-white shadow-xl flex items-end p-6 sm:p-8">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        <div className="relative z-10 space-y-1">
          <Link
            to="/guest/menu"
            className="inline-flex items-center gap-1 text-xs font-bold text-slate-300 hover:text-white mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Full Menu
          </Link>
          <h1 className="font-serif font-black text-2xl sm:text-4xl text-white">
            {category.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            {category.description}
          </p>
        </div>
      </div>

      <FoodFilterBar totalCount={categoryFoods.length} />

      <FoodGrid
        foods={categoryFoods}
        emptyTitle={`No dishes available in ${category.name}`}
        emptyDescription="Try selecting another category or resetting filters."
      />
    </div>
  );
};
