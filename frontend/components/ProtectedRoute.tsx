'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { isAuthenticated, checkAuth } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) {
        return (
            <div className="flex flex-col items-center justify-center p-16 text-slate-400">
                <div className="w-12 h-12 border-3 border-slate-600 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p>Checking authentication...</p>
            </div>
        );
    }

    return <>{children}</>;
}
