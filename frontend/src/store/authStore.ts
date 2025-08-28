import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  isAuthenticated: boolean;
  user: { usuario: string; role: string } | null;
  token: string | null;
  login: (token: string, user: { usuario: string; role: string }) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      token: null,
      
      login: (token, user) => {
        localStorage.setItem('admin_token', token);
        set({ isAuthenticated: true, user, token });
      },
      
      logout: () => {
        localStorage.removeItem('admin_token');
        set({ isAuthenticated: false, user: null, token: null });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        token: state.token
      })
    }
  )
);