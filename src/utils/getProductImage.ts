import type { Product } from '../interfaces/ProductInterface';

export const getProductImage = (product: Product, color?: string) =>
  (color && product.colorImages?.[color]) || product.mainImage;