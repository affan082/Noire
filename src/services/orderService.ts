import { mockOrders } from '../data/mock/orders';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { Order } from '../interfaces/OrderInterface';
import { delay } from './api/apiConfig';

let runtimeOrders: Order[] = [...mockOrders];

/** [PENDING] Replace with backend Orders API */
export const orderService = {
  async getOrders(): Promise<ApiResponse<Order[]>> {
    await delay(140);
    return { data: [...runtimeOrders], isMock: true };
  },

  async getOrderById(id: string): Promise<ApiResponse<Order | null>> {
    await delay(100);
    const found = runtimeOrders.find((o) => o.id === id || o.orderNumber === id) ?? null;
    return { data: found, isMock: true };
  },

  async createMockOrder(order: Order): Promise<ApiResponse<Order>> {
    await delay(300);
    const mockOrder: Order = { ...order, isMockOrder: true, paymentStatus: 'mock_simulated' };
    runtimeOrders = [mockOrder, ...runtimeOrders];
    return {
      data: mockOrder,
      message: 'Mock order recorded locally. No real payment or shipment occurred.',
      isMock: true,
    };
  },

  async updateMockOrderStatus(orderId: string, status: Order['orderStatus']): Promise<ApiResponse<Order | null>> {
    await delay(120);
    let updated: Order | null = null;
    runtimeOrders = runtimeOrders.map((o) => {
      if (o.id === orderId) {
        updated = { ...o, orderStatus: status, updatedAt: new Date().toISOString() };
        return updated;
      }
      return o;
    });
    return { data: updated, isMock: true };
  },
};
