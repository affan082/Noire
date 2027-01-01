import { mockReviews } from '../data/mock/reviews';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { Review } from '../interfaces/ReviewInterface';
import { delay } from './api/apiConfig';

let runtimeReviews: Review[] = [...mockReviews];

/** [PENDING] Replace with backend Reviews API */
export const reviewService = {
  async getAllReviews(): Promise<ApiResponse<Review[]>> {
    await delay(80);
    return { data: [...runtimeReviews], isMock: true };
  },

  async getProductReviews(productId: string): Promise<ApiResponse<Review[]>> {
    await delay(80);
    return { data: runtimeReviews.filter((r) => r.productId === productId), isMock: true };
  },

  async submitReview(review: Omit<Review, 'id' | 'createdAt'>): Promise<ApiResponse<Review>> {
    await delay(200);
    const created: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    runtimeReviews = [created, ...runtimeReviews];
    return { data: created, message: 'Review submitted (mock).', isMock: true };
  },
};
