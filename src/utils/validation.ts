import { HotelRoom, FoodItem, HotelSettings } from '../types';

export interface ValidationResult {
  isValid: boolean;
  errorMessage?: string;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10;
}

export function validateRoom(
  roomNumber: string,
  availableRooms: HotelRoom[]
): { isValid: boolean; room?: HotelRoom; message?: string } {
  if (!roomNumber || !roomNumber.trim()) {
    return { isValid: false, message: 'Please enter or select your hotel room number.' };
  }

  const cleanNum = roomNumber.trim();
  const room = availableRooms.find((r) => r.roomNumber.toLowerCase() === cleanNum.toLowerCase());

  if (!room) {
    return {
      isValid: false,
      message: `Room ${cleanNum} does not exist in our hotel room directory. Please verify with reception.`,
    };
  }

  if (room.status === 'MAINTENANCE') {
    return {
      isValid: false,
      message: `Room ${cleanNum} is currently under maintenance. Please contact the front desk.`,
    };
  }

  return { isValid: true, room };
}

export function validateOrderItemAvailability(
  food: FoodItem,
  requestedQuantity: number,
  settings: HotelSettings
): ValidationResult {
  if (!settings.isKitchenOpenManual || !settings.isAcceptingOrders) {
    return { isValid: false, errorMessage: 'Kitchen is currently closed and not accepting orders.' };
  }

  if (food.isAvailableOverride === false) {
    return { isValid: false, errorMessage: `${food.name} is temporarily unavailable from the kitchen.` };
  }

  const availablePortions = Math.max(0, food.quantity - (food.reservedQuantity || 0));

  if (availablePortions <= 0) {
    return { isValid: false, errorMessage: `${food.name} is currently sold out.` };
  }

  if (requestedQuantity > availablePortions) {
    return {
      isValid: false,
      errorMessage: `Only ${availablePortions} portions of ${food.name} are available right now.`,
    };
  }

  return { isValid: true };
}
