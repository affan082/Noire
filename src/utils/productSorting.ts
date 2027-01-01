import type { SortOption } from '../interfaces/FiltersInterface';
import type { Product } from '../interfaces/ProductInterface';

export const sortProducts = (products: Product[], sort: SortOption): Product[] => {
  const copy = [...products];
  switch (sort) {
    case 'newest':
      return copy.sort((a, b) => {
        if (a.isNewArrival !== b.isNewArrival) return a.isNewArrival ? -1 : 1;
        return (b.createdAt ?? '').localeCompare(a.createdAt ?? '');
      });
    case 'best-selling':
      return copy.sort((a, b) => {
        if (a.isBestSeller !== b.isBestSeller) return a.isBestSeller ? -1 : 1;
        return (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
      });
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating-desc':
      return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case 'featured':
    default:
      return copy.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  }
};
