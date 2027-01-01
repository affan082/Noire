import { createContext, useContext, useState, type ReactNode } from 'react';
import type { ProductFilters, SortOption } from '../../interfaces/FiltersInterface';

interface CategoryContextValue {
  filters: ProductFilters;
  sort: SortOption;
  setFilters: (next: ProductFilters) => void;
  setSort: (sort: SortOption) => void;
  clearFilters: () => void;
}

const defaultFilters: ProductFilters = {
  departments: [],
  categories: [],
  genders: [],
  sizes: [],
  colors: [],
};

const CategoryContext = createContext<CategoryContextValue | null>(null);

export const CategoryProvider = ({
  initialFilters,
  children,
}: {
  initialFilters?: Partial<ProductFilters>;
  children: ReactNode;
}) => {
  const [filters, setFilters] = useState<ProductFilters>({
    ...defaultFilters,
    ...initialFilters,
  });
  const [sort, setSort] = useState<SortOption>('featured');

  const clearFilters = () =>
    setFilters({ ...defaultFilters, collection: filters.collection });

  return (
    <CategoryContext.Provider value={{ filters, sort, setFilters, setSort, clearFilters }}>
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategoryState = () => {
  const ctx = useContext(CategoryContext);
  if (!ctx) throw new Error('useCategoryState must be used within CategoryProvider');
  return ctx;
};
