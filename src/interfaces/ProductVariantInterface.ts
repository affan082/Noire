export interface ProductVariantColor {
  name: string;
  code: string;
  swatch?: string;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string;
  color: ProductVariantColor;
  image?: string;
  price?: number;
  stockQuantity: number;
  isAvailable: boolean;
  attributes?: Record<string, string>;
}
