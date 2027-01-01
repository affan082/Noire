import type { ApiResponse } from '../interfaces/ApiInterface';
import { delay } from './api/apiConfig';

/** [PENDING] Replace with backend Newsletter API */
export const newsletterService = {
  async subscribe(email: string): Promise<ApiResponse<boolean>> {
    await delay(220);
    return {
      data: true,
      message: `Subscribed ${email} to NOIRE updates (simulated).`,
      isMock: true,
    };
  },
};
