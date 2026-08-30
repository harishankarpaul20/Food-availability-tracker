import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FoodItem, FoodCategory, FilterState, BatchRestockLog } from '../types';
import { foodService } from '../services/foodService';
import { categoryService } from '../services/categoryService';
import { storageService } from '../services/storageService';
import { useSettings } from './SettingsContext';
import { calculateFoodAvailability } from '../utils/availabilityLogic';

interface FoodContextType {
  foods: FoodItem[];
  categories: FoodCategory[];
  favorites: string[];
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  toggleFavorite: (foodId: string) => void;
  isFavorite: (foodId: string) => boolean;
  refreshFoods: () => void;
  getFoodById: (id: string) => FoodItem | undefined;
  addFood: (food: Omit<FoodItem, 'id' | 'createdAt' | 'updatedAt'>) => FoodItem;
  updateFood: (id: string, updates: Partial<FoodItem>) => FoodItem | null;
  deleteFood: (id: string) => boolean;
  duplicateFood: (id: string) => FoodItem | null;
  adjustPortions: (id: string, delta: number) => void;
  addNewBatch: (id: string, batchQty: number, prepMinutes: number, chef: string, notes?: string) => BatchRestockLog;
  toggleAvailabilityOverride: (id: string, isAvailable: boolean) => void;
  setPreparingStatus: (id: string, isPreparing: boolean, minutes?: number) => void;
  subscribeToRestock: (foodId: string, emailOrRoom: string) => void;
  addCategory: (category: Omit<FoodCategory, 'id'>) => FoodCategory;
  updateCategory: (id: string, updates: Partial<FoodCategory>) => FoodCategory | null;
  deleteCategory: (id: string) => boolean;
  filteredFoods: FoodItem[];
  availableNowFoods: FoodItem[];
  lowStockFoods: FoodItem[];
  soldOutFoods: FoodItem[];
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  selectedCategory: 'ALL',
  dietaryFilter: 'ALL',
  availabilityFilter: 'ALL',
  maxPrice: 1000,
  maxPrepTime: 60,
  minRating: 0,
  spiceLevel: 'ALL',
  sortBy: 'FEATURED',
};

const FoodContext = createContext<FoodContextType | undefined>(undefined);

export const FoodProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useSettings();
  const [foods, setFoods] = useState<FoodItem[]>(() => {
    storageService.initStorage();
    return foodService.getAllFoods();
  });

  const [categories, setCategories] = useState<FoodCategory[]>(() => {
    return categoryService.getAllCategories();
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    return storageService.getItem<string[]>(storageService.KEYS.FAVORITES, []);
  });

  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTERS);

  const refreshFoods = useCallback(() => {
    setFoods([...foodService.getAllFoods()]);
    setCategories([...categoryService.getAllCategories()]);
  }, []);

  const toggleFavorite = (foodId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(foodId) ? prev.filter((id) => id !== foodId) : [...prev, foodId];
      storageService.setItem(storageService.KEYS.FAVORITES, next);
      return next;
    });
  };

  const isFavorite = (foodId: string) => favorites.includes(foodId);

  const resetFilters = () => {
    setFilterState(DEFAULT_FILTERS);
  };

  const getFoodById = (id: string) => foods.find((f) => f.id === id);

  const addFood = (foodData: Omit<FoodItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const created = foodService.addFood(foodData);
    refreshFoods();
    return created;
  };

  const updateFood = (id: string, updates: Partial<FoodItem>) => {
    const updated = foodService.updateFood(id, updates);
    refreshFoods();
    return updated;
  };

  const deleteFood = (id: string) => {
    const result = foodService.deleteFood(id);
    refreshFoods();
    return result;
  };

  const duplicateFood = (id: string) => {
    const duplicated = foodService.duplicateFood(id);
    refreshFoods();
    return duplicated;
  };

  const adjustPortions = (id: string, delta: number) => {
    foodService.adjustPortions(id, delta);
    refreshFoods();
  };

  const addNewBatch = (id: string, batchQty: number, prepMinutes: number, chef: string, notes?: string) => {
    const { log } = foodService.addNewBatch(id, batchQty, prepMinutes, chef, notes);
    refreshFoods();
    return log;
  };

  const toggleAvailabilityOverride = (id: string, isAvailable: boolean) => {
    foodService.toggleAvailabilityOverride(id, isAvailable);
    refreshFoods();
  };

  const setPreparingStatus = (id: string, isPreparing: boolean, minutes?: number) => {
    foodService.setPreparingStatus(id, isPreparing, minutes);
    refreshFoods();
  };

  const subscribeToRestock = (foodId: string, emailOrRoom: string) => {
    foodService.subscribeToRestock(foodId, emailOrRoom);
  };

  const addCategory = (catData: Omit<FoodCategory, 'id'>) => {
    const created = categoryService.addCategory(catData);
    refreshFoods();
    return created;
  };

  const updateCategory = (id: string, updates: Partial<FoodCategory>) => {
    const updated = categoryService.updateCategory(id, updates);
    refreshFoods();
    return updated;
  };

  const deleteCategory = (id: string) => {
    const res = categoryService.deleteCategory(id);
    refreshFoods();
    return res;
  };

  // Categorized availability splits
  const availableNowFoods = foods.filter((f) => {
    const res = calculateFoodAvailability(f, settings);
    return res.status === 'AVAILABLE';
  });

  const lowStockFoods = foods.filter((f) => {
    const res = calculateFoodAvailability(f, settings);
    return res.status === 'LOW_STOCK';
  });

  const soldOutFoods = foods.filter((f) => {
    const res = calculateFoodAvailability(f, settings);
    return res.status === 'SOLD_OUT' || res.status === 'PREPARING';
  });

  // Filtered & Sorted Foods for Guest and Menu Views
  const filteredFoods = foods.filter((food) => {
    // 1. Search Query (name, description, ingredients, tags)
    if (filterState.searchQuery.trim()) {
      const q = filterState.searchQuery.toLowerCase();
      const matchName = food.name.toLowerCase().includes(q);
      const matchDesc = food.description.toLowerCase().includes(q);
      const matchTags = food.tags.some((t) => t.toLowerCase().includes(q));
      const matchIng = food.ingredients.some((i) => i.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchTags && !matchIng) return false;
    }

    // 2. Category Filter
    if (filterState.selectedCategory !== 'ALL') {
      if (food.categoryId !== filterState.selectedCategory) return false;
    }

    // 3. Dietary Filter
    if (filterState.dietaryFilter === 'VEG_ONLY' && !food.isVegetarian) return false;
    if (filterState.dietaryFilter === 'NON_VEG_ONLY' && food.isVegetarian) return false;
    if (filterState.dietaryFilter === 'VEGAN_ONLY' && !food.isVegan) return false;

    // 4. Availability Filter
    const avail = calculateFoodAvailability(food, settings);
    if (filterState.availabilityFilter === 'AVAILABLE_NOW' && !avail.isOrderable) return false;
    if (filterState.availabilityFilter === 'LOW_STOCK' && avail.status !== 'LOW_STOCK') return false;
    if (filterState.availabilityFilter === 'SPECIALS' && !food.featured && !food.chefSpecial) return false;

    // 5. Price & Prep Time & Rating & Spice
    if (food.price > filterState.maxPrice) return false;
    if (food.preparationTimeMinutes > filterState.maxPrepTime) return false;
    if (food.rating < filterState.minRating) return false;
    if (filterState.spiceLevel !== 'ALL' && food.spiceLevel !== filterState.spiceLevel) return false;

    return true;
  }).sort((a, b) => {
    switch (filterState.sortBy) {
      case 'PRICE_ASC':
        return a.price - b.price;
      case 'PRICE_DESC':
        return b.price - a.price;
      case 'RATING_DESC':
        return b.rating - a.rating;
      case 'PREP_TIME_ASC':
        return a.preparationTimeMinutes - b.preparationTimeMinutes;
      case 'MOST_ORDERED':
        return (b.soldQuantity || 0) - (a.soldQuantity || 0);
      case 'NEWEST':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'FEATURED':
      default:
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  return (
    <FoodContext.Provider
      value={{
        foods,
        categories,
        favorites,
        filterState,
        setFilterState,
        resetFilters,
        toggleFavorite,
        isFavorite,
        refreshFoods,
        getFoodById,
        addFood,
        updateFood,
        deleteFood,
        duplicateFood,
        adjustPortions,
        addNewBatch,
        toggleAvailabilityOverride,
        setPreparingStatus,
        subscribeToRestock,
        addCategory,
        updateCategory,
        deleteCategory,
        filteredFoods,
        availableNowFoods,
        lowStockFoods,
        soldOutFoods,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
};

export const useFood = () => {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFood must be used within a FoodProvider');
  }
  return context;
};
