export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku?: string;
  description?: string;
  shortDescription?: string;
  departmentId: string;
  categoryId: string;
  subcategoryId?: string;
  price: number;
  compareAtPrice?: number;
  currency: 'PKR';
  images?: ProductImage[];
  /** Normalized from requirements field "Main Image" — map backend thumbnail here */
  mainImage: string;
  colorImages?: Record<string, string>;
  variants?: import('./ProductVariantInterface').ProductVariant[];
  colors?: ProductColor[];
  sizes?: string[];
  stockQuantity?: number;
  isAvailable: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
  isTrending?: boolean;
  tags?: string[];
  gender: 'men' | 'women' | 'unisex';
  rating?: number;
  reviewCount?: number;
  specifications?: Record<string, string>;
  createdAt?: string;
  updatedAt?: string;
}
