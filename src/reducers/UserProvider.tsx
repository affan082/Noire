import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import type { Address } from '../interfaces/AddressInterface';
import type { User } from '../interfaces/UserInterface';
import { userService } from '../services/userService';
import { AuthContext } from './AuthProvider';

interface UserContextValue {
  profile: User | null;
  addresses: Address[];
  updateProfile: (patch: Partial<Pick<User, 'name' | 'phone' | 'email'>>) => Promise<void>;
  saveAddress: (address: Address) => Promise<void>;
  deleteAddress: (addressId: string) => Promise<void>;
}

export const UserContext = createContext<UserContextValue | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const auth = useContext(AuthContext);
  const profile = auth?.user ?? null;

  const updateProfile = useCallback(
    async (patch: Partial<Pick<User, 'name' | 'phone' | 'email'>>) => {
      if (!profile || !auth) return;
      const res = await userService.updateProfile(profile, patch);
      auth.updateCurrentUser(res.data);
    },
    [profile, auth],
  );

  const saveAddress = useCallback(
    async (address: Address) => {
      if (!profile || !auth) return;
      const res = await userService.saveAddress(profile.addresses, address);
      auth.updateCurrentUser({ ...profile, addresses: res.data });
    },
    [profile, auth],
  );

  const deleteAddress = useCallback(
    async (addressId: string) => {
      if (!profile || !auth) return;
      const res = await userService.deleteAddress(profile.addresses, addressId);
      auth.updateCurrentUser({ ...profile, addresses: res.data });
    },
    [profile, auth],
  );

  const value = useMemo<UserContextValue>(
    () => ({
      profile,
      addresses: profile?.addresses ?? [],
      updateProfile,
      saveAddress,
      deleteAddress,
    }),
    [profile, updateProfile, saveAddress, deleteAddress],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
