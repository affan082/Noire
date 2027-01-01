import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { siteConfig } from '../config/site-config';
import type { CartItem, CartTotals } from '../interfaces/CartInterface';
import type { Product } from '../interfaces/ProductInterface';
import { cartService } from '../services/cartService';
import { couponService } from '../services/couponService';
import { getProductImage } from '../utils/getProductImage';

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  couponCode: string | null;
  couponMessage: string | null;
  isMiniCartOpen: boolean;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  addItem: (
    product: Product,
    options?: { size?: string; color?: string; quantity?: number; variantId?: string },
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => cartService.load());
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);

  useEffect(() => {
    cartService.save(items);
  }, [items]);

  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.lineTotal, 0), [items]);

  // Re-validate active discount bounds cleanly when cart changes
  const effectiveDiscount = useMemo(() => {
    if (!couponCode || subtotal === 0) return 0;
    return Math.min(discountAmount, subtotal);
  }, [couponCode, discountAmount, subtotal]);

  const totals = useMemo<CartTotals>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const shippingCost =
      items.length === 0 || subtotal >= siteConfig.freeShippingThreshold
        ? 0
        : siteConfig.standardShippingFee;
    const total = Math.max(0, subtotal - effectiveDiscount + shippingCost);
    return { subtotal, discount: effectiveDiscount, shippingCost, total, itemCount };
  }, [items, subtotal, effectiveDiscount]);

  const addItem = useCallback(
    (
      product: Product,
      options: { size?: string; color?: string; quantity?: number; variantId?: string } = {},
    ) => {
      const qty = Math.max(1, options.quantity ?? 1);
      const size = options.size;
      const color = options.color ?? product.colors?.[0]?.name;
      const key = `${product.id}__${size ?? 'na'}__${color ?? 'na'}`;

      setItems((prev) => {
        const existing = prev.find((i) => i.id === key);
        if (existing) {
          return prev.map((i) =>
            i.id === key
              ? { ...i, quantity: i.quantity + qty, lineTotal: (i.quantity + qty) * i.unitPrice }
              : i,
          );
        }
        const newItem: CartItem = {
          id: key,
          productId: product.id,
          variantId: options.variantId,
          productSnapshot: {
            id: product.id,
            name: product.name,
            slug: product.slug,
            mainImage: getProductImage(product, color),
            sku: product.sku,
            departmentId: product.departmentId,
          },
          selectedSize: size,
          selectedColor: color,
          quantity: qty,
          unitPrice: product.price,
          lineTotal: qty * product.price,
        };
        return [...prev, newItem];
      });
    },
    [],
  );

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.id !== itemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.id === itemId ? { ...i, quantity, lineTotal: quantity * i.unitPrice } : i,
      ),
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode(null);
    setDiscountAmount(0);
    setCouponMessage(null);
    cartService.clear();
  }, []);

  const applyCoupon = useCallback(
    async (code: string): Promise<boolean> => {
      const res = await couponService.validateCoupon(code, subtotal);
      if (res.data.valid && res.data.coupon) {
        setCouponCode(res.data.coupon.code);
        setDiscountAmount(res.data.discountAmount);
        setCouponMessage(res.message ?? `Applied ${res.data.coupon.code}.`);
        return true;
      }
      setCouponMessage(res.data.reason ?? 'Invalid coupon code.');
      return false;
    },
    [subtotal],
  );

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
    setDiscountAmount(0);
    setCouponMessage(null);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      couponCode,
      couponMessage,
      isMiniCartOpen,
      openMiniCart: () => setIsMiniCartOpen(true),
      closeMiniCart: () => setIsMiniCartOpen(false),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
    }),
    [
      items,
      totals,
      couponCode,
      couponMessage,
      isMiniCartOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
