import { mockUsers } from '../data/mock/users';
import type { ApiResponse } from '../interfaces/ApiInterface';
import type { User } from '../interfaces/UserInterface';
import { delay } from './api/apiConfig';

const SESSION_KEY = 'noire_mock_session_v1';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  phone?: string;
  password: string;
}

/**
 * [PENDING] Replace mock session logic with real backend Auth API.
 * SECURITY: Passwords are never persisted, logged, or stored in browser storage.
 */
export const authService = {
  loadSession(): User | null {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  },

  saveSession(user: User | null): void {
    try {
      if (!user) {
        localStorage.removeItem(SESSION_KEY);
        return;
      }
      // Explicitly persist only safe non-sensitive user fields
      const safeUser: User = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role,
        emailVerified: user.emailVerified,
        addresses: user.addresses,
        createdAt: user.createdAt,
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    } catch {
      // Ignore
    }
  },

  async login(payload: LoginPayload): Promise<ApiResponse<User>> {
    await delay(260);
    const normalizedEmail = payload.email.trim().toLowerCase();
    const matched = mockUsers.find((u) => u.email.toLowerCase() === normalizedEmail);
    const user: User = matched ?? {
      id: `usr-${Date.now()}`,
      name: normalizedEmail.split('@')[0] || 'NOIRE Guest',
      email: normalizedEmail,
      role: normalizedEmail.includes('admin') ? 'admin' : 'customer',
      emailVerified: true,
      addresses: mockUsers[0].addresses,
      createdAt: new Date().toISOString(),
    };
    this.saveSession(user);
    return { data: user, message: 'Signed in (mock session).', isMock: true };
  },

  async register(payload: RegisterPayload): Promise<ApiResponse<User>> {
    await delay(300);
    const user: User = {
      id: `usr-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      phone: payload.phone?.trim() || undefined,
      role: 'customer',
      emailVerified: false,
      addresses: [],
      createdAt: new Date().toISOString(),
    };
    this.saveSession(user);
    return { data: user, message: 'Account created (mock session). Verification email simulated.', isMock: true };
  },

  async loginAsDemoAdmin(): Promise<ApiResponse<User>> {
    await delay(180);
    const admin = mockUsers.find((u) => u.role === 'admin')!;
    this.saveSession(admin);
    return { data: admin, message: 'Signed in to demo admin session.', isMock: true };
  },

  async requestPasswordReset(email: string): Promise<ApiResponse<boolean>> {
    await delay(220);
    return {
      data: true,
      message: `If an account exists for ${email}, a simulated reset link has been sent.`,
      isMock: true,
    };
  },

  async resetPassword(): Promise<ApiResponse<boolean>> {
    await delay(220);
    return { data: true, message: 'Password updated (mock simulation).', isMock: true };
  },

  logout(): void {
    this.saveSession(null);
  },
};
