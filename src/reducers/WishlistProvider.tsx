import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { wishlistService } from '../services/wishlistService';

interface WishlistContextValue {
  productIds: string[];
  colors: Record<string, string>;
  count: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string, color?: string) => void;
  removeFromWishlist: (productId: string) => void;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [productIds, setProductIds] = useState<string[]>(() => wishlistService.load());
  const [colors, setColors] = useState<Record<string, string>>(() => wishlistService.loadColors());

  useEffect(() => {
    wishlistService.save(productIds);
  }, [productIds]);

  useEffect(() => {
    wishlistService.saveColors(colors);
  }, [colors]);

  const isInWishlist = useCallback(
    (productId: string) => productIds.includes(productId),
    [productIds],
  );

  const toggleWishlist = useCallback((productId: string, color?: string) => {
    setProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
    setColors((prev) => {
      const next = { ...prev };
      if (color) next[productId] = color;
      else delete next[productId];
      return next;
    });
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setProductIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const value = useMemo(
    () => ({
      productIds,
      colors,
      count: productIds.length,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
    }),
    [productIds, colors, isInWishlist, toggleWishlist, removeFromWishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
