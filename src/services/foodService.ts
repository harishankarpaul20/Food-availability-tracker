import { FoodItem, BatchRestockLog } from '../types';
import { storageService } from './storageService';

class FoodService {
  getAllFoods(): FoodItem[] {
    return storageService.getItem<FoodItem[]>(storageService.KEYS.FOODS, []);
  }

  getFoodById(id: string): FoodItem | undefined {
    const foods = this.getAllFoods();
    return foods.find((f) => f.id === id);
  }

  saveFoods(foods: FoodItem[]): void {
    storageService.setItem(storageService.KEYS.FOODS, foods);
  }

  addFood(food: Omit<FoodItem, 'id' | 'createdAt' | 'updatedAt'>): FoodItem {
    const foods = this.getAllFoods();
    const newFood: FoodItem = {
      ...food,
      id: `food-${Date.now()}`,
      soldQuantity: 0,
      reservedQuantity: 0,
      wastedQuantity: 0,
      rating: 5.0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    foods.unshift(newFood);
    this.saveFoods(foods);
    return newFood;
  }

  updateFood(id: string, updates: Partial<FoodItem>): FoodItem | null {
    const foods = this.getAllFoods();
    const index = foods.findIndex((f) => f.id === id);
    if (index === -1) return null;

    const updated: FoodItem = {
      ...foods[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    foods[index] = updated;
    this.saveFoods(foods);
    return updated;
  }

  deleteFood(id: string): boolean {
    const foods = this.getAllFoods();
    const filtered = foods.filter((f) => f.id !== id);
    if (filtered.length === foods.length) return false;
    this.saveFoods(filtered);
    return true;
  }

  duplicateFood(id: string): FoodItem | null {
    const existing = this.getFoodById(id);
    if (!existing) return null;

    return this.addFood({
      ...existing,
      name: `${existing.name} (Copy)`,
      quantity: 10,
    });
  }

  /**
   * Adjust portions (+ / -) by kitchen staff
   */
  adjustPortions(id: string, delta: number): FoodItem | null {
    const food = this.getFoodById(id);
    if (!food) return null;
    const newQuantity = Math.max(0, food.quantity + delta);
    return this.updateFood(id, { quantity: newQuantity });
  }

  /**
   * Kitchen adds a newly prepared food batch
   */
  addNewBatch(
    id: string,
    batchQuantity: number,
    prepMinutes: number,
    chefName: string,
    notes?: string
  ): { food: FoodItem | null; log: BatchRestockLog } {
    const food = this.getFoodById(id);
    if (!food) {
      throw new Error(`Food with id ${id} not found`);
    }

    const newTotal = food.quantity + batchQuantity;
    const updatedFood = this.updateFood(id, {
      quantity: newTotal,
      isPreparing: false,
      isAvailableOverride: true,
      preparationTimeMinutes: prepMinutes || food.preparationTimeMinutes,
    });

    const log: BatchRestockLog = {
      id: `batch-${Date.now()}`,
      foodId: id,
      foodName: food.name,
      batchQuantity,
      preparationMinutes: prepMinutes,
      chefName,
      notes,
      timestamp: new Date().toISOString(),
    };

    return { food: updatedFood, log };
  }

  /**
   * Mark food sold out or available manually
   */
  toggleAvailabilityOverride(id: string, isAvailable: boolean): FoodItem | null {
    return this.updateFood(id, { isAvailableOverride: isAvailable });
  }

  /**
   * Set batch preparing status with countdown estimate
   */
  setPreparingStatus(id: string, isPreparing: boolean, estimatedMinutes?: number): FoodItem | null {
    return this.updateFood(id, {
      isPreparing,
      preparingEstimatedMinutes: estimatedMinutes || 15,
    });
  }

  /**
   * Subscribed guests for notification when sold out item is restocked
   */
  subscribeToRestock(foodId: string, emailOrRoom: string): boolean {
    const subs = storageService.getItem<{ foodId: string; userContact: string; createdAt: string }[]>(
      storageService.KEYS.NOTIFY_SUBSCRIPTIONS,
      []
    );
    subs.push({ foodId, userContact: emailOrRoom, createdAt: new Date().toISOString() });
    storageService.setItem(storageService.KEYS.NOTIFY_SUBSCRIPTIONS, subs);
    return true;
  }
}

export const foodService = new FoodService();
