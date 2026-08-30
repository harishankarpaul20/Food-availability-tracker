import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { CartItem, FoodItem, Coupon } from '../types';
import { storageService } from '../services/storageService';
import { useSettings } from './SettingsContext';
import { couponService } from '../services/couponService';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (food: FoodItem, quantity?: number, instructions?: string) => void;
  updateQuantity: (foodId: string, quantity: number) => void;
  removeFromCart: (foodId: string) => void;
  clearCart: () => void;
  updateItemInstructions: (foodId: string, instructions: string) => void;
  appliedCoupon: Coupon | null;
  couponCodeInput: string;
  setCouponCodeInput: (code: string) => void;
  couponDiscountAmount: number;
  couponMessage: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  itemCount: number;
  subtotal: number;
  serviceCharge: number;
  tax: number;
  total: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  getCartItemQuantity: (foodId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings } = useSettings();
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    storageService.initStorage();
    return storageService.getItem<CartItem[]>(storageService.KEYS.CART, []);
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponCodeInput, setCouponCodeInput] = useState<string>('');
  const [couponDiscountAmount, setCouponDiscountAmount] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<string>('');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    storageService.setItem(storageService.KEYS.CART, cartItems);
  }, [cartItems]);

  const itemCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.food.price * item.quantity, 0);
  }, [cartItems]);

  // Recalculate coupon on subtotal change
  useEffect(() => {
    if (appliedCoupon) {
      const res = couponService.validateCoupon(appliedCoupon.code, subtotal);
      if (res.isValid) {
        setCouponDiscountAmount(res.discountAmount);
      } else {
        setAppliedCoupon(null);
        setCouponDiscountAmount(0);
        setCouponMessage(res.message);
      }
    }
  }, [subtotal, appliedCoupon]);

  const serviceCharge = useMemo(() => {
    return Math.round((subtotal * (settings.serviceChargePercentage || 5)) / 100);
  }, [subtotal, settings.serviceChargePercentage]);

  const tax = useMemo(() => {
    return Math.round((subtotal * (settings.taxPercentage || 5)) / 100);
  }, [subtotal, settings.taxPercentage]);

  const total = useMemo(() => {
    const calc = subtotal + serviceCharge + tax - couponDiscountAmount;
    return Math.max(0, calc);
  }, [subtotal, serviceCharge, tax, couponDiscountAmount]);

  const addToCart = (food: FoodItem, quantity: number = 1, instructions?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.food.id === food.id);
      if (existingIdx !== -1) {
        const next = [...prev];
        const newQty = next[existingIdx].quantity + quantity;
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: newQty,
          specialInstructions: instructions || next[existingIdx].specialInstructions,
        };
        return next;
      }
      return [...prev, { food, quantity, specialInstructions: instructions }];
    });
  };

  const updateQuantity = (foodId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(foodId);
      return;
    }
    setCartItems((prev) => {
      return prev.map((item) => (item.food.id === foodId ? { ...item, quantity } : item));
    });
  };

  const removeFromCart = (foodId: string) => {
    setCartItems((prev) => prev.filter((item) => item.food.id !== foodId));
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponDiscountAmount(0);
    setCouponMessage('');
    setCouponCodeInput('');
  };

  const updateItemInstructions = (foodId: string, instructions: string) => {
    setCartItems((prev) =>
      prev.map((item) => (item.food.id === foodId ? { ...item, specialInstructions: instructions } : item))
    );
  };

  const applyCoupon = (code: string): boolean => {
    const res = couponService.validateCoupon(code, subtotal);
    setCouponMessage(res.message);
    if (res.isValid && res.coupon) {
      setAppliedCoupon(res.coupon);
      setCouponDiscountAmount(res.discountAmount);
      return true;
    } else {
      setAppliedCoupon(null);
      setCouponDiscountAmount(0);
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponDiscountAmount(0);
    setCouponMessage('Coupon removed.');
    setCouponCodeInput('');
  };

  const getCartItemQuantity = (foodId: string): number => {
    const item = cartItems.find((ci) => ci.food.id === foodId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        updateItemInstructions,
        appliedCoupon,
        couponCodeInput,
        setCouponCodeInput,
        couponDiscountAmount,
        couponMessage,
        applyCoupon,
        removeCoupon,
        itemCount,
        subtotal,
        serviceCharge,
        tax,
        total,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        getCartItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
