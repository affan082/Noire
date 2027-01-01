export type SortOption =
  | 'featured'
  | 'newest'
  | 'best-selling'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc';

/**
 * Approved filter dimensions: Department, Category, Gender, Size, Color
 */
export interface ProductFilters {
  departments: string[];
  categories: string[];
  genders: Array<'men' | 'women' | 'unisex'>;
  sizes: string[];
  colors: string[];
  search?: string;
  collection?: 'new-arrivals' | 'best-sellers' | 'sale' | 'trending';
}
