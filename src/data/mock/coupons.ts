import type { Coupon } from '../../interfaces/CouponInterface';

export const mockCoupons: Coupon[] = [
  {
    id: 'cpn-1',
    code: 'NOIRE10',
    description: '10% off your order (up to Rs. 2,500).',
    discountType: 'percentage',
    discountValue: 10,
    minimumOrderValue: 2000,
    maximumDiscount: 2500,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    isActive: true,
  },
  {
    id: 'cpn-2',
    code: 'WELCOME500',
    description: 'Flat Rs. 500 off orders above Rs. 3,000.',
    discountType: 'fixed',
    discountValue: 500,
    minimumOrderValue: 3000,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    isActive: true,
  },
];
