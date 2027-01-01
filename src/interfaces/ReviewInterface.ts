export interface Review {
  id: string;
  productId: string;
  userDisplayName: string;
  rating: number;
  title: string;
  comment: string;
  verifiedPurchase?: boolean;
  createdAt: string;
  images?: string[];
}
