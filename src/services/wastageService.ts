import { WastageRecord } from '../types';
import { storageService } from './storageService';
import { foodService } from './foodService';

class WastageService {
  getAllWastage(): WastageRecord[] {
    const waste = storageService.getItem<WastageRecord[]>(storageService.KEYS.WASTAGE, []);
    return waste.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getWastageRecords(): WastageRecord[] {
    return this.getAllWastage();
  }

  getTotalWastageCost(): number {
    return this.getAllWastage().reduce((sum, w) => sum + w.totalCost, 0);
  }

  getWastageSummaryByReason(): Record<string, number> {
    const records = this.getAllWastage();
    const summary: Record<string, number> = {};
    records.forEach((r) => {
      summary[r.reason] = (summary[r.reason] || 0) + r.totalCost;
    });
    return summary;
  }

  saveWastage(waste: WastageRecord[]): void {
    storageService.setItem(storageService.KEYS.WASTAGE, waste);
  }

  /**
   * Log food wastage and increment food item wasted quantity count
   */
  logWastage(record: Omit<WastageRecord, 'id' | 'createdAt'>): WastageRecord {
    const all = this.getAllWastage();
    const newRecord: WastageRecord = {
      ...record,
      id: `waste-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    all.unshift(newRecord);
    this.saveWastage(all);

    // Update food wasted count & subtract from stock if still in stock
    const food = foodService.getFoodById(record.foodId);
    if (food) {
      foodService.updateFood(food.id, {
        wastedQuantity: (food.wastedQuantity || 0) + record.quantity,
        quantity: Math.max(0, food.quantity - record.quantity),
      });
    }

    return newRecord;
  }

  deleteWastage(id: string): boolean {
    const all = this.getAllWastage();
    const filtered = all.filter((w) => w.id !== id);
    if (filtered.length === all.length) return false;
    this.saveWastage(filtered);
    return true;
  }
}

export const wastageService = new WastageService();
