// ============================================================
// VanOS 2.0 — Auth Store (Zustand)
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProfile, UserRole, Tenant } from '@/lib/types';

interface AuthState {
  user: UserProfile | null;
  tenant: Tenant | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  isDemoMode: boolean;

  // Actions
  setUser: (user: UserProfile | null) => void;
  setTenant: (tenant: Tenant | null) => void;
  setLoading: (loading: boolean) => void;
  setDemoMode: (demo: boolean) => void;
  logout: () => void;
  hasPermission: (permission: string) => boolean;
  isRole: (role: UserRole) => boolean;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      tenant: null,
      isLoading: true,
      isAuthenticated: false,
      isDemoMode: true, // Start in demo mode

      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        }),

      setTenant: (tenant) => set({ tenant }),

      setLoading: (isLoading) => set({ isLoading }),

      setDemoMode: (isDemoMode) => set({ isDemoMode }),

      logout: () => {
        document.cookie = 'vanos-role=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        set({
          user: null,
          tenant: null,
          isAuthenticated: false,
          isDemoMode: true,
        });
      },

      hasPermission: (permission: string) => {
        const { user } = get();
        if (!user) return false;
        if (user.role === 'super_admin') return true;
        if (user.role === 'admin') {
          return user.permissions?.includes(permission as never) ?? false;
        }
        if (user.role === 'worker') {
          return user.workerPermissions?.includes(permission as never) ?? false;
        }
        return false;
      },

      isRole: (role: UserRole) => {
        const { user } = get();
        return user?.role === role;
      },
    }),
    {
      name: 'vanos-auth',
      partialize: (state) => ({
        isDemoMode: state.isDemoMode,
      }),
    }
  )
);
