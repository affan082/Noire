import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../interfaces/UserInterface';
import { authService, type LoginPayload, type RegisterPayload } from '../services/authService';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  loginAsDemoAdmin: () => Promise<User>;
  updateCurrentUser: (user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => authService.loadSession());

  const login = useCallback(async (payload: LoginPayload) => {
    const res = await authService.login(payload);
    setUser(res.data);
    return res.data;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const res = await authService.register(payload);
    setUser(res.data);
    return res.data;
  }, []);

  const loginAsDemoAdmin = useCallback(async () => {
    const res = await authService.loginAsDemoAdmin();
    setUser(res.data);
    return res.data;
  }, []);

  const updateCurrentUser = useCallback((nextUser: User) => {
    authService.saveSession(nextUser);
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      loginAsDemoAdmin,
      updateCurrentUser,
      logout,
    }),
    [user, login, register, loginAsDemoAdmin, updateCurrentUser, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
