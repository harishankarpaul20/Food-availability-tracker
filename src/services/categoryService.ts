import { FoodCategory } from '../types';
import { storageService } from './storageService';

class CategoryService {
  getAllCategories(): FoodCategory[] {
    const cats = storageService.getItem<FoodCategory[]>(storageService.KEYS.CATEGORIES, []);
    return cats.sort((a, b) => a.order - b.order);
  }

  getCategoryById(id: string): FoodCategory | undefined {
    return this.getAllCategories().find((c) => c.id === id);
  }

  saveCategories(categories: FoodCategory[]): void {
    storageService.setItem(storageService.KEYS.CATEGORIES, categories);
  }

  addCategory(category: Omit<FoodCategory, 'id'>): FoodCategory {
    const categories = this.getAllCategories();
    const newCat: FoodCategory = {
      ...category,
      id: `cat-${Date.now()}`,
    };
    categories.push(newCat);
    this.saveCategories(categories);
    return newCat;
  }

  updateCategory(id: string, updates: Partial<FoodCategory>): FoodCategory | null {
    const categories = this.getAllCategories();
    const index = categories.findIndex((c) => c.id === id);
    if (index === -1) return null;

    const updated: FoodCategory = {
      ...categories[index],
      ...updates,
    };
    categories[index] = updated;
    this.saveCategories(categories);
    return updated;
  }

  deleteCategory(id: string): boolean {
    const categories = this.getAllCategories();
    const filtered = categories.filter((c) => c.id !== id);
    if (filtered.length === categories.length) return false;
    this.saveCategories(filtered);
    return true;
  }
}

export const categoryService = new CategoryService();
