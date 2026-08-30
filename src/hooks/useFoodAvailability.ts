import { useMemo } from 'react';
import { FoodItem, FoodAvailabilityResult } from '../types';
import { useSettings } from '../context/SettingsContext';
import { calculateFoodAvailability } from '../utils/availabilityLogic';

export function useFoodAvailability(food: FoodItem, bypassSchedule: boolean = false): FoodAvailabilityResult {
  const { settings } = useSettings();

  return useMemo(() => {
    return calculateFoodAvailability(food, settings, bypassSchedule);
  }, [food, settings, bypassSchedule]);
}
