import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { wishlistService } from '../services/wishlistService';

interface WishlistContextValue {
  productIds: string[];
  count: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [productIds, setProductIds] = useState<string[]>(() => wishlistService.load());

  useEffect(() => {
    wishlistService.save(productIds);
  }, [productIds]);

  const isInWishlist = useCallback(
    (productId: string) => productIds.includes(productId),
    [productIds],
  );

  const toggleWishlist = useCallback((productId: string) => {
    setProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setProductIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const value = useMemo(
    () => ({
      productIds,
      count: productIds.length,
      isInWishlist,
      toggleWishlist,
      removeFromWishlist,
    }),
    [productIds, isInWishlist, toggleWishlist, removeFromWishlist],
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
