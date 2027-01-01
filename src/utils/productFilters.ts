import type { ProductFilters } from '../interfaces/FiltersInterface';
import type { Product } from '../interfaces/ProductInterface';
import type { Category } from '../interfaces/CategoryInterface';

export const filterProducts = (
  products: Product[],
  filters: ProductFilters,
  categories: Category[] = [],
): Product[] => {
  const categoryMap = new Map(categories.map((c) => [c.id, c]));
  const query = filters.search?.trim().toLowerCase() ?? '';

  return products.filter((product) => {
    if (filters.collection === 'new-arrivals' && !product.isNewArrival) return false;
    if (filters.collection === 'best-sellers' && !product.isBestSeller) return false;
    if (filters.collection === 'sale' && !product.isOnSale) return false;
    if (filters.collection === 'trending' && !product.isTrending) return false;

    if (
      filters.departments.length > 0 &&
      !filters.departments.includes(product.departmentId)
    ) {
      return false;
    }

    if (filters.categories.length > 0) {
      const cat = categoryMap.get(product.categoryId);
      const subCat = product.subcategoryId ? categoryMap.get(product.subcategoryId) : undefined;
      const matchesCat =
        filters.categories.includes(product.categoryId) ||
        (product.subcategoryId ? filters.categories.includes(product.subcategoryId) : false) ||
        (cat ? filters.categories.includes(cat.slug) : false) ||
        (subCat ? filters.categories.includes(subCat.slug) : false);
      if (!matchesCat) return false;
    }

    if (filters.genders.length > 0 && !filters.genders.includes(product.gender)) {
      return false;
    }

    if (filters.sizes.length > 0) {
      const productSizes = (product.sizes ?? []).map((s) => s.toUpperCase());
      const matchesSize = filters.sizes.some((s) => productSizes.includes(s.toUpperCase()));
      if (!matchesSize) return false;
    }

    if (filters.colors.length > 0) {
      const productColors = (product.colors ?? []).map((c) => c.name.toLowerCase());
      const matchesColor = filters.colors.some((c) => productColors.includes(c.toLowerCase()));
      if (!matchesColor) return false;
    }

    if (query) {
      const catName = categoryMap.get(product.categoryId)?.name.toLowerCase() ?? '';
      const subCatName = product.subcategoryId
        ? categoryMap.get(product.subcategoryId)?.name.toLowerCase() ?? ''
        : '';
      const haystack = [
        product.name,
        product.shortDescription ?? '',
        product.departmentId,
        catName,
        subCatName,
        ...(product.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }

    return true;
  });
};
