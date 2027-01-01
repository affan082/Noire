import type { CartItem } from '../interfaces/CartInterface';

const CART_STORAGE_KEY = 'noire_mock_cart_v1';

/** [PENDING] Replace localStorage adapter with backend Cart API */
export const cartService = {
  load(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  },
  save(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Ignore
    }
  },
};
