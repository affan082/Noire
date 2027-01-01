import type { Address } from './AddressInterface';

/**
 * Frontend-safe User view.
 * NOTE: password is intentionally excluded from stored user models and mock data.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'customer' | 'admin';
  emailVerified?: boolean;
  addresses: Address[];
  createdAt: string;
}
