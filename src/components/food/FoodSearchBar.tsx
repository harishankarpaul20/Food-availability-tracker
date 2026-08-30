import React from 'react';
import { useFood } from '../../context/FoodContext';
import { Search, X } from 'lucide-react';

interface FoodSearchBarProps {
  placeholder?: string;
  className?: string;
}

export const FoodSearchBar: React.FC<FoodSearchBarProps> = ({
  placeholder = 'Search by food name, ingredient, cuisine (e.g. biryani, paneer, dosa)...',
  className = '',
}) => {
  const { filterState, setFilterState } = useFood();

  const handleClear = () => {
    setFilterState((prev) => ({ ...prev, searchQuery: '' }));
  };

  return (
    <div className={`relative w-full ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
        <Search className="w-4 h-4" />
      </div>

      <input
        type="text"
        value={filterState.searchQuery}
        onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
        placeholder={placeholder}
        className="w-full pl-11 pr-10 py-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 shadow-sm transition-all"
      />

      {filterState.searchQuery && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};
