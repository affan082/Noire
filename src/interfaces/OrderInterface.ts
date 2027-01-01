import type { Address } from './AddressInterface';
import type { CartItem } from './CartInterface';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cod' | 'card';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'mock_simulated';

export interface Order {
  id: string;
  orderNumber: string;
  customerEmail?: string;
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  currency: 'PKR';
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  couponCode?: string;
  isMockOrder?: boolean;
  createdAt: string;
  updatedAt: string;
}
