import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@smart-travel/types';
import ApiClient from '@smart-travel/api-client';

// Fix for Vite - use custom base URL
const apiClient = new ApiClient('http://localhost:5000/api/v1');

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        const response = await apiClient.login(email, password);
        const { user, tokens } = response.data!;
        apiClient.setToken(tokens.accessToken);
        set({
          user,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          isAuthenticated: true,
        });
      },
      register: async (data: any) => {
        const response = await apiClient.register(data);
        const { user, tokens } = response.data!;
        apiClient.setToken(tokens.accessToken);
        set({
          user,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          isAuthenticated: true,
        });
      },
      logout: () => {
        apiClient.clearToken();
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        });
      },
      setUser: (user: User) => set({ user }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

export { apiClient };
