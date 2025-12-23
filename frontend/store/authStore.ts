import { create } from 'zustand';
import { authAPI } from '@/lib/api';

interface User {
    _id: string;
    name: string;
    email: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    checkAuth: () => void;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,

    login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authAPI.login({ email, password });
            const { token, _id, name, email: userEmail } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ _id, name, email: userEmail }));

            set({
                user: { _id, name, email: userEmail },
                token,
                isAuthenticated: true,
                isLoading: false
            });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Login failed',
                isLoading: false
            });
            throw error;
        }
    },

    register: async (name: string, email: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await authAPI.register({ name, email, password });
            const { token, _id, email: userEmail } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ _id, name, email: userEmail }));

            set({
                user: { _id, name, email: userEmail },
                token,
                isAuthenticated: true,
                isLoading: false
            });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Registration failed',
                isLoading: false
            });
            throw error;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({
            user: null,
            token: null,
            isAuthenticated: false
        });
    },

    checkAuth: () => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            const userStr = localStorage.getItem('user');

            if (token && userStr) {
                try {
                    const user = JSON.parse(userStr);
                    set({ user, token, isAuthenticated: true });
                } catch {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                }
            }
        }
    },

    clearError: () => set({ error: null })
}));
