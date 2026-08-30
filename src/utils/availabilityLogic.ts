import { FoodItem, FoodAvailabilityResult, HotelSettings } from '../types';

/**
 * Checks whether a given meal schedule is currently active based on current local time.
 */
export function isMealScheduleActive(startTimeStr?: string, endTimeStr?: string): boolean {
  if (!startTimeStr || !endTimeStr) return true;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  const [startH, startM] = startTimeStr.split(':').map(Number);
  const [endH, endM] = endTimeStr.split(':').map(Number);

  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;

  if (startTotal <= endTotal) {
    // Standard same-day window e.g. 06:30 to 11:30
    return currentMinutes >= startTotal && currentMinutes <= endTotal;
  } else {
    // Overnight window e.g. 23:00 to 03:30
    return currentMinutes >= startTotal || currentMinutes <= endTotal;
  }
}

/**
 * Centralized Food Availability Engine (Section 12 of Master Specification)
 * 
 * Logic:
 * IF kitchen is closed / orders paused -> UNAVAILABLE / TEMPORARILY_UNAVAILABLE
 * ELSE IF food schedule is inactive -> SCHEDULE_INACTIVE
 * ELSE IF manual override is false -> TEMPORARILY_UNAVAILABLE
 * ELSE IF isPreparing is true and quantity == 0 -> PREPARING (New Batch Preparing)
 * ELSE IF quantity <= 0 -> SOLD_OUT
 * ELSE IF quantity <= lowStockThreshold -> LOW_STOCK
 * ELSE -> AVAILABLE
 */
export function calculateFoodAvailability(
  food: FoodItem,
  settings: HotelSettings,
  bypassScheduleForAdmin: boolean = false
): FoodAvailabilityResult {
  const portionsLeft = Math.max(0, food.quantity - (food.reservedQuantity || 0));
  const threshold = food.lowStockThreshold || settings.lowStockGlobalThreshold || 5;

  // 1. Check Kitchen Global Operational State
  if (!settings.isKitchenOpenManual || !settings.isAcceptingOrders) {
    return {
      status: 'TEMPORARILY_UNAVAILABLE',
      isOrderable: false,
      badgeLabel: 'Kitchen Closed / Paused',
      badgeColorClass: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700',
      descriptionText: settings.pausedOrdersMessage || 'The kitchen is currently closed. Please check operating hours.',
      portionsLeft,
    };
  }

  // 2. Check Manual Food Override
  if (food.isAvailableOverride === false) {
    return {
      status: 'TEMPORARILY_UNAVAILABLE',
      isOrderable: false,
      badgeLabel: 'Temporarily Unavailable',
      badgeColorClass: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-400',
      descriptionText: 'Item temporarily off menu by kitchen.',
      portionsLeft: 0,
    };
  }

  // 3. Check Scheduled Service Hours (e.g., Breakfast vs Late Night)
  if (!bypassScheduleForAdmin && food.schedule && food.schedule.mealType !== 'ALL_DAY') {
    const isScheduleOpen = isMealScheduleActive(food.schedule.startTime, food.schedule.endTime);
    if (!isScheduleOpen) {
      return {
        status: 'SCHEDULE_INACTIVE',
        isOrderable: false,
        badgeLabel: `Hours: ${food.schedule.label}`,
        badgeColorClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
        descriptionText: `Available during ${food.schedule.label}`,
        portionsLeft,
      };
    }
  }

  // 4. Check If Batch Cooking in Progress
  if (food.isPreparing && portionsLeft <= 0) {
    return {
      status: 'PREPARING',
      isOrderable: false,
      badgeLabel: `Preparing (${food.preparingEstimatedMinutes || 15}m)`,
      badgeColorClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-800 animate-pulse',
      descriptionText: `New batch is cooking! Expected in ~${food.preparingEstimatedMinutes || 15} minutes.`,
      portionsLeft: 0,
      estimatedWaitMinutes: food.preparingEstimatedMinutes || 15,
    };
  }

  // 5. Check Sold Out
  if (portionsLeft <= 0) {
    return {
      status: 'SOLD_OUT',
      isOrderable: false,
      badgeLabel: 'Sold Out',
      badgeColorClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
      descriptionText: 'Sold out for today. Click "Notify Me" to get alerted on restock.',
      portionsLeft: 0,
    };
  }

  // 6. Check Low Stock
  if (portionsLeft <= threshold) {
    return {
      status: 'LOW_STOCK',
      isOrderable: true,
      badgeLabel: `Few Left (${portionsLeft} left)`,
      badgeColorClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      descriptionText: `Only ${portionsLeft} portions left! Order soon.`,
      portionsLeft,
    };
  }

  // 7. Available
  return {
    status: 'AVAILABLE',
    isOrderable: true,
    badgeLabel: `${portionsLeft} portions available`,
    badgeColorClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    descriptionText: `${portionsLeft} portions ready to prepare.`,
    portionsLeft,
  };
}
