import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Order, OrderStatus, FoodReview, PaymentMethod } from '../types';
import { orderService } from '../services/orderService';
import { reviewService } from '../services/reviewService';
import { storageService } from '../services/storageService';
import { useAuth } from './AuthContext';
import { useFood } from './FoodContext';
import { useCart } from './CartContext';
import { useSettings } from './SettingsContext';

interface OrderContextType {
  orders: Order[];
  reviews: FoodReview[];
  refreshOrders: () => void;
  getOrderById: (id: string) => Order | undefined;
  createOrder: (params: {
    roomNumber: string;
    floor: number;
    paymentMethod: PaymentMethod;
    specialInstructions?: string;
  }) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: OrderStatus, staffName?: string, note?: string) => Order | null;
  submitReview: (orderId: string, foodId: string, foodName: string, rating: number, comment: string) => FoodReview;
  moderateReview: (id: string, isApproved: boolean, adminResponse?: string) => void;
  guestOrders: Order[];
  activeKitchenOrders: Order[];
  readyForDeliveryOrders: Order[];
  latestPlacedOrder: Order | null;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const { refreshFoods } = useFood();
  const { cartItems, subtotal, serviceCharge, tax, total, appliedCoupon, couponDiscountAmount, clearCart } = useCart();
  const { settings } = useSettings();

  const [orders, setOrders] = useState<Order[]>(() => {
    storageService.initStorage();
    return orderService.getAllOrders();
  });

  const [reviews, setReviews] = useState<FoodReview[]>(() => {
    return reviewService.getAllReviews();
  });

  const [latestPlacedOrder, setLatestPlacedOrder] = useState<Order | null>(null);

  const refreshOrders = useCallback(() => {
    setOrders([...orderService.getAllOrders()]);
    setReviews([...reviewService.getAllReviews()]);
  }, []);

  const getOrderById = (id: string) => {
    return orders.find((o) => o.id === id);
  };

  const createOrder = async (params: {
    roomNumber: string;
    floor: number;
    paymentMethod: PaymentMethod;
    specialInstructions?: string;
  }): Promise<Order> => {
    if (cartItems.length === 0) {
      throw new Error('Your cart is empty.');
    }

    const order = orderService.createOrder({
      guest: currentUser,
      roomNumber: params.roomNumber,
      floor: params.floor,
      items: cartItems,
      subtotal,
      serviceCharge,
      tax,
      discount: couponDiscountAmount,
      couponCode: appliedCoupon?.code,
      total,
      paymentMethod: params.paymentMethod,
      specialInstructions: params.specialInstructions,
      settings,
    });

    setLatestPlacedOrder(order);
    clearCart();
    refreshFoods();
    refreshOrders();

    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, staffName?: string, note?: string) => {
    const updated = orderService.updateOrderStatus(orderId, status, staffName, note);
    refreshOrders();
    return updated;
  };

  const submitReview = (orderId: string, foodId: string, foodName: string, rating: number, comment: string) => {
    const rev = reviewService.addReview({
      orderId,
      foodId,
      foodName,
      guestId: currentUser.id,
      guestName: currentUser.name,
      roomNumber: currentUser.roomNumber || '205',
      rating,
      comment,
    });
    refreshOrders();
    refreshFoods();
    return rev;
  };

  const moderateReview = (id: string, isApproved: boolean, adminResponse?: string) => {
    reviewService.moderateReview(id, isApproved, adminResponse);
    refreshOrders();
  };

  const guestOrders = orders.filter(
    (o) => o.guestId === currentUser.id || (currentUser.roomNumber && o.roomNumber === currentUser.roomNumber)
  );

  const activeKitchenOrders = orders.filter((o) =>
    ['SUBMITTED', 'ACCEPTED', 'PREPARING'].includes(o.orderStatus)
  );

  const readyForDeliveryOrders = orders.filter((o) =>
    ['READY', 'OUT_FOR_DELIVERY'].includes(o.orderStatus)
  );

  return (
    <OrderContext.Provider
      value={{
        orders,
        reviews,
        refreshOrders,
        getOrderById,
        createOrder,
        updateOrderStatus,
        submitReview,
        moderateReview,
        guestOrders,
        activeKitchenOrders,
        readyForDeliveryOrders,
        latestPlacedOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};
