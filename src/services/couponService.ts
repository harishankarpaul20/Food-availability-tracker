import { Coupon } from '../types';
import { storageService } from './storageService';

class CouponService {
  getAllCoupons(): Coupon[] {
    return storageService.getItem<Coupon[]>(storageService.KEYS.COUPONS, []);
  }

  getCoupons(): Coupon[] {
    return this.getAllCoupons();
  }

  getCouponByCode(code: string): Coupon | undefined {
    const coupons = this.getAllCoupons();
    return coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);
  }

  saveCoupons(coupons: Coupon[]): void {
    storageService.setItem(storageService.KEYS.COUPONS, coupons);
  }

  addCoupon(coupon: Omit<Coupon, 'id' | 'usageCount'>): Coupon {
    const coupons = this.getAllCoupons();
    const newCoupon: Coupon = {
      ...coupon,
      code: coupon.code.toUpperCase().trim(),
      id: `coup-${Date.now()}`,
      usageCount: 0,
    };
    coupons.unshift(newCoupon);
    this.saveCoupons(coupons);
    return newCoupon;
  }

  updateCoupon(id: string, updates: Partial<Coupon>): Coupon | null {
    const coupons = this.getAllCoupons();
    const index = coupons.findIndex((c) => c.id === id);
    if (index === -1) return null;

    const updated: Coupon = {
      ...coupons[index],
      ...updates,
      code: updates.code ? updates.code.toUpperCase().trim() : coupons[index].code,
    };
    coupons[index] = updated;
    this.saveCoupons(coupons);
    return updated;
  }

  deleteCoupon(id: string): boolean {
    const coupons = this.getAllCoupons();
    const filtered = coupons.filter((c) => c.id !== id);
    if (filtered.length === coupons.length) return false;
    this.saveCoupons(filtered);
    return true;
  }

  /**
   * Validates coupon against cart total amount
   */
  validateCoupon(
    code: string,
    subtotal: number
  ): { isValid: boolean; discountAmount: number; message: string; coupon?: Coupon } {
    if (!code || !code.trim()) {
      return { isValid: false, discountAmount: 0, message: 'Please enter a coupon code.' };
    }

    const coupon = this.getCouponByCode(code);
    if (!coupon) {
      return { isValid: false, discountAmount: 0, message: 'Invalid or inactive promo code.' };
    }

    if (new Date(coupon.validUntil).getTime() < new Date().getTime()) {
      return { isValid: false, discountAmount: 0, message: 'This coupon code has expired.' };
    }

    if (subtotal < coupon.minimumOrderAmount) {
      return {
        isValid: false,
        discountAmount: 0,
        message: `Minimum order amount of ₹${coupon.minimumOrderAmount} required for this coupon.`,
      };
    }

    let discount = 0;
    if (coupon.discountType === 'PERCENTAGE') {
      discount = (subtotal * coupon.discountValue) / 100;
      if (coupon.maxDiscountAmount && discount > coupon.maxDiscountAmount) {
        discount = coupon.maxDiscountAmount;
      }
    } else {
      discount = coupon.discountValue;
    }

    discount = Math.min(discount, subtotal);

    return {
      isValid: true,
      discountAmount: Math.round(discount),
      message: `Coupon "${coupon.code}" applied successfully! You saved ₹${Math.round(discount)}.`,
      coupon,
    };
  }
}

export const couponService = new CouponService();
