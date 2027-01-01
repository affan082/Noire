import { mockCoupons } from '../data/mock/coupons';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { Coupon } from '../interfaces/CouponInterface';
import { delay } from './api/apiConfig';

export interface CouponValidationResult {
  valid: boolean;
  coupon?: Coupon;
  discountAmount: number;
  reason?: string;
}

/** [PENDING] Replace with backend Coupons API */
export const couponService = {
  async validateCoupon(code: string, subtotal: number): Promise<ApiResponse<CouponValidationResult>> {
    await delay(180);
    const normalized = code.trim().toUpperCase();
    const coupon = mockCoupons.find((c) => c.code === normalized && c.isActive);
    if (!coupon) {
      return {
        data: { valid: false, discountAmount: 0, reason: 'Coupon code not found. Try NOIRE10 or WELCOME500.' },
        isMock: true,
      };
    }
    if (subtotal < coupon.minimumOrderValue) {
      return {
        data: {
          valid: false,
          discountAmount: 0,
          reason: `Minimum order of Rs. ${coupon.minimumOrderValue.toLocaleString('en-PK')} required.`,
        },
        isMock: true,
      };
    }
    let discountAmount =
      coupon.discountType === 'percentage'
        ? Math.round((subtotal * coupon.discountValue) / 100)
        : coupon.discountValue;
    if (coupon.maximumDiscount && discountAmount > coupon.maximumDiscount) {
      discountAmount = coupon.maximumDiscount;
    }
    return {
      data: { valid: true, coupon, discountAmount },
      message: `Coupon ${coupon.code} applied (mock).`,
      isMock: true,
    };
  },
};
