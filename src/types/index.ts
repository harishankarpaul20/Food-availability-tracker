export type AvailabilityStatus =
  | 'AVAILABLE'
  | 'LOW_STOCK'
  | 'SOLD_OUT'
  | 'TEMPORARILY_UNAVAILABLE'
  | 'PREPARING'
  | 'SCHEDULE_INACTIVE';

export type DietaryType = 'VEGETARIAN' | 'NON_VEGETARIAN' | 'VEGAN' | 'EGGETARIAN' | 'JAIN';

export type SpiceLevel = 0 | 1 | 2 | 3; // 0: None, 1: Mild, 2: Medium, 3: Hot/Spicy

export type MealSchedule = 'ALL_DAY' | 'BREAKFAST' | 'LUNCH' | 'SNACKS' | 'DINNER' | 'LATE_NIGHT';

export interface FoodSchedule {
  mealType: MealSchedule;
  startTime: string; // e.g. "07:00"
  endTime: string;   // e.g. "11:00"
  daysOfWeek?: number[]; // 0-6 (Sun-Sat), if omitted all days
  label: string;     // e.g. "Breakfast (7:00 AM - 11:00 AM)"
}

export interface FoodItem {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  price: number;
  discountPercentage?: number; // e.g. 10 for 10% off
  image: string;
  ingredients: string[];
  allergens: string[];
  quantity: number;            // Current available portion count
  reservedQuantity: number;    // Quantity locked in pending orders
  soldQuantity: number;        // Historical total sold
  wastedQuantity: number;      // Historical portions wasted
  lowStockThreshold: number;   // Portions below which status is LOW_STOCK (default 5)
  isAvailableOverride?: boolean; // Kitchen manual override (true/false)
  isPreparing?: boolean;       // If new batch is currently cooking
  preparingEstimatedMinutes?: number; // Minutes remaining for current batch
  preparationTimeMinutes: number; // Avg standard cooking time
  rating: number;              // Average rating e.g. 4.8
  reviewCount: number;
  dietary: DietaryType;
  isVegetarian: boolean;
  isVegan: boolean;
  spiceLevel: SpiceLevel;
  calories: number;
  tags: string[];
  schedule: FoodSchedule;
  featured?: boolean;
  chefSpecial?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FoodCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  iconName: string;
  order: number;
  isActive: boolean;
}

export type OrderStatus =
  | 'SUBMITTED'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REJECTED';

export type PaymentMethod = 'PAY_AT_ROOM' | 'CASH' | 'CARD' | 'UPI' | 'ROOM_BILL';
export type PaymentStatus = 'PENDING' | 'PAID' | 'REFUNDED' | 'BILLED_TO_ROOM';

export interface OrderItem {
  foodId: string;
  foodName: string;
  image: string;
  price: number;
  quantity: number;
  specialInstructions?: string;
  isVegetarian: boolean;
  categoryName?: string;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  note?: string;
  performedBy?: string;
}

export interface Order {
  id: string; // e.g. "ORD-2026-00842"
  guestId: string;
  guestName: string;
  guestPhone: string;
  roomNumber: string;
  floor: number;
  items: OrderItem[];
  subtotal: number;
  serviceCharge: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  specialInstructions?: string;
  estimatedDeliveryMinutes: number;
  rejectionReason?: string;
  timeline: OrderTimelineEvent[];
  assignedStaffId?: string;
  assignedStaffName?: string;
  createdAt: string;
  acceptedAt?: string;
  preparingAt?: string;
  readyAt?: string;
  outForDeliveryAt?: string;
  deliveredAt?: string;
  cancelledAt?: string;
}

export interface CartItem {
  food: FoodItem;
  quantity: number;
  specialInstructions?: string;
}

export type RoomType = 'DELUXE' | 'SUITE' | 'EXECUTIVE' | 'PRESIDENTIAL' | 'PREMIUM_KING';
export type RoomStatus = 'AVAILABLE' | 'OCCUPIED' | 'CLEANING' | 'MAINTENANCE';

export interface HotelRoom {
  id: string;
  roomNumber: string; // e.g. "205"
  floor: number;
  roomType: RoomType;
  status: RoomStatus;
  currentGuestName?: string;
  currentGuestPhone?: string;
  checkInDate?: string;
  checkOutDate?: string;
  qrCodeId: string;
}

export type UserRole = 'GUEST' | 'KITCHEN_STAFF' | 'DELIVERY_STAFF' | 'HOTEL_ADMIN' | 'MANAGER';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  roomNumber?: string;
  status: 'ACTIVE' | 'INACTIVE';
  avatar?: string;
  createdAt: string;
}

export type FoodAvailabilityStatus = AvailabilityStatus;

export interface FoodReview {
  id: string;
  orderId: string;
  foodId: string;
  foodName: string;
  guestId: string;
  guestName: string;
  roomNumber: string;
  rating: number; // 1-5
  comment: string;
  isModerated: boolean;
  adminResponse?: string;
  createdAt: string;
}

export type NotificationType =
  | 'ORDER_STATUS'
  | 'FOOD_AVAILABLE'
  | 'LOW_STOCK'
  | 'KITCHEN_ALERT'
  | 'PROMOTION'
  | 'SYSTEM';

export interface AppNotification {
  id: string;
  userId?: string;       // target user or all if undefined
  targetRole?: UserRole; // target role e.g. 'KITCHEN_STAFF'
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  orderId?: string;
  foodId?: string;
  createdAt: string;
}

export type DiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT';

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;       // e.g. 15 for 15% or 100 for ₹100
  minimumOrderAmount: number;  // e.g. 500
  maxDiscountAmount?: number;  // e.g. 200
  applicableCategoryId?: string;
  validUntil: string;
  usageCount: number;
  maxUsageLimit?: number;
  isActive: boolean;
}

export type WastageReason =
  | 'OVERPREPARED'
  | 'EXPIRED'
  | 'DAMAGED'
  | 'CUSTOMER_CANCELLATION'
  | 'QUALITY_PROBLEM'
  | 'OTHER';

export interface WastageRecord {
  id: string;
  foodId: string;
  foodName: string;
  categoryName: string;
  quantity: number;
  costPerPortion: number;
  totalCost: number;
  reason: WastageReason;
  notes?: string;
  reportedBy: string;
  date: string;
  createdAt: string;
}

export interface BatchRestockLog {
  id: string;
  foodId: string;
  foodName: string;
  batchQuantity: number;
  quantityAdded?: number;
  preparationMinutes: number;
  preparationTimeMinutes?: number;
  chefName: string;
  addedBy?: string;
  notes?: string;
  timestamp: string;
}

export interface HotelSettings {
  hotelName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  currencySymbol: string;
  kitchenOpenTime: string;  // "06:00"
  kitchenCloseTime: string; // "23:59"
  isKitchenOpenManual: boolean;
  isAcceptingOrders: boolean;
  pausedOrdersMessage?: string;
  serviceChargePercentage: number; // e.g. 5
  taxPercentage: number;           // e.g. 5
  minimumOrderAmount: number;      // e.g. 200
  estimatedBaseDeliveryMinutes: number; // e.g. 25
  lowStockGlobalThreshold: number; // e.g. 5
  kitchenOperatingHours?: {
    breakfast: { start: string; end: string };
    lunch: { start: string; end: string };
    dinner: { start: string; end: string };
    lateNight: { start: string; end: string };
  };
}

export interface FilterState {
  searchQuery: string;
  selectedCategory: string; // 'ALL' or categoryId
  dietaryFilter: 'ALL' | 'VEG_ONLY' | 'NON_VEG_ONLY' | 'VEGAN_ONLY';
  availabilityFilter: 'ALL' | 'AVAILABLE_NOW' | 'LOW_STOCK' | 'SPECIALS';
  maxPrice: number;
  maxPrepTime: number;
  minRating: number;
  spiceLevel: 'ALL' | number;
  sortBy:
    | 'FEATURED'
    | 'PRICE_ASC'
    | 'PRICE_DESC'
    | 'RATING_DESC'
    | 'PREP_TIME_ASC'
    | 'MOST_ORDERED'
    | 'NEWEST';
}

export interface FoodAvailabilityResult {
  status: AvailabilityStatus;
  isOrderable: boolean;
  badgeLabel: string;
  badgeColorClass: string;
  descriptionText: string;
  portionsLeft: number;
  estimatedWaitMinutes?: number;
}
