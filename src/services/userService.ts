import type { Address } from '../interfaces/AddressInterface';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { User } from '../interfaces/UserInterface';
import { delay } from './api/apiConfig';

/** [PENDING] Replace with backend Users API */
export const userService = {
  async updateProfile(user: User, patch: Partial<Pick<User, 'name' | 'phone' | 'email'>>): Promise<ApiResponse<User>> {
    await delay(200);
    return { data: { ...user, ...patch }, message: 'Profile updated (mock).', isMock: true };
  },

  async saveAddress(addresses: Address[], address: Address): Promise<ApiResponse<Address[]>> {
    await delay(180);
    const exists = addresses.some((a) => a.id === address.id);
    let next = exists
      ? addresses.map((a) => (a.id === address.id ? address : a))
      : [...addresses, address];
    if (address.isDefault) {
      next = next.map((a) => ({ ...a, isDefault: a.id === address.id }));
    }
    return { data: next, message: 'Address saved (mock).', isMock: true };
  },

  async deleteAddress(addresses: Address[], addressId: string): Promise<ApiResponse<Address[]>> {
    await delay(150);
    return {
      data: addresses.filter((a) => a.id !== addressId),
      message: 'Address removed (mock).',
      isMock: true,
    };
  },
};
