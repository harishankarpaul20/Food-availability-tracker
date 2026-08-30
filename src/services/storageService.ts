import {
  INITIAL_FOODS,
  INITIAL_CATEGORIES,
  INITIAL_ROOMS,
  INITIAL_USERS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_COUPONS,
  INITIAL_WASTAGE,
  INITIAL_SETTINGS,
} from '../data';
import {
  FoodItem,
  FoodCategory,
  HotelRoom,
  User,
  Order,
  FoodReview,
  AppNotification,
  Coupon,
  WastageRecord,
  HotelSettings,
} from '../types';

const STORAGE_KEYS = {
  FOODS: 'shfa_foods_v1',
  CATEGORIES: 'shfa_categories_v1',
  ROOMS: 'shfa_rooms_v1',
  USERS: 'shfa_users_v1',
  ORDERS: 'shfa_orders_v1',
  REVIEWS: 'shfa_reviews_v1',
  NOTIFICATIONS: 'shfa_notifications_v1',
  COUPONS: 'shfa_coupons_v1',
  WASTAGE: 'shfa_wastage_v1',
  SETTINGS: 'shfa_settings_v1',
  CURRENT_USER: 'shfa_current_user_v1',
  CART: 'shfa_cart_v1',
  FAVORITES: 'shfa_favorites_v1',
  THEME: 'shfa_theme_v1',
  NOTIFY_SUBSCRIPTIONS: 'shfa_notify_subscriptions_v1',
  RESTOCK_LOGS: 'shfa_restock_logs_v1',
};

class StorageService {
  /**
   * Auto initializes localStorage with realistic mock datasets if not already present
   */
  initStorage() {
    if (typeof window === 'undefined') return;

    if (!localStorage.getItem(STORAGE_KEYS.FOODS)) {
      this.setItem(STORAGE_KEYS.FOODS, INITIAL_FOODS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
      this.setItem(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
      this.setItem(STORAGE_KEYS.ROOMS, INITIAL_ROOMS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      this.setItem(STORAGE_KEYS.USERS, INITIAL_USERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      this.setItem(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
      this.setItem(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      this.setItem(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.COUPONS)) {
      this.setItem(STORAGE_KEYS.COUPONS, INITIAL_COUPONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.WASTAGE)) {
      this.setItem(STORAGE_KEYS.WASTAGE, INITIAL_WASTAGE);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      this.setItem(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      // Default to Aditya Sharma (Room 205)
      this.setItem(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FAVORITES)) {
      this.setItem(STORAGE_KEYS.FAVORITES, ['food-hyderabadi-chicken-biryani', 'food-masala-dosa']);
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFY_SUBSCRIPTIONS)) {
      this.setItem(STORAGE_KEYS.NOTIFY_SUBSCRIPTIONS, []);
    }
    if (!localStorage.getItem(STORAGE_KEYS.RESTOCK_LOGS)) {
      this.setItem(STORAGE_KEYS.RESTOCK_LOGS, []);
    }
  }

  getItem<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.error(`Error reading ${key} from localStorage:`, e);
      return defaultValue;
    }
  }

  setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error writing ${key} to localStorage:`, e);
    }
  }

  removeItem(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error(`Error removing ${key} from localStorage:`, e);
    }
  }

  clearAll() {
    this.resetAllToFactoryDefaults();
  }

  resetAllToFactoryDefaults() {
    this.setItem(STORAGE_KEYS.FOODS, INITIAL_FOODS);
    this.setItem(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    this.setItem(STORAGE_KEYS.ROOMS, INITIAL_ROOMS);
    this.setItem(STORAGE_KEYS.USERS, INITIAL_USERS);
    this.setItem(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
    this.setItem(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);
    this.setItem(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
    this.setItem(STORAGE_KEYS.COUPONS, INITIAL_COUPONS);
    this.setItem(STORAGE_KEYS.WASTAGE, INITIAL_WASTAGE);
    this.setItem(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
    this.setItem(STORAGE_KEYS.CURRENT_USER, INITIAL_USERS[0]);
    this.setItem(STORAGE_KEYS.FAVORITES, ['food-hyderabadi-chicken-biryani', 'food-masala-dosa']);
    this.setItem(STORAGE_KEYS.CART, []);
    this.setItem(STORAGE_KEYS.NOTIFY_SUBSCRIPTIONS, []);
    this.setItem(STORAGE_KEYS.RESTOCK_LOGS, []);
  }

  get KEYS() {
    return STORAGE_KEYS;
  }
}

export const storageService = new StorageService();

