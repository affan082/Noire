export interface CartProductSnapshot {
  id: string;
  name: string;
  slug: string;
  mainImage: string;
  sku?: string;
  departmentId: string;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  productSnapshot: CartProductSnapshot;
  selectedSize?: string;
  selectedColor?: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface CartTotals {
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  itemCount: number;
}
