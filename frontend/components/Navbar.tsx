'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const { user, isAuthenticated, logout, checkAuth } = useAuthStore();
    const [mounted, setMounted] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        checkAuth();
        setMounted(true);
    }, [checkAuth]);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        router.push('/');
    };

    const closeMenu = () => setMenuOpen(false);

    if (!mounted) {
        return (
            <nav className="bg-slate-900/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                    <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
                        <span className="text-3xl">📝</span>
                        BlogSite
                    </Link>
                </div>
            </nav>
        );
    }

    return (
        <nav className="bg-slate-900/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
                    <span className="text-3xl">📝</span>
                    BlogSite
                </Link>

                {/* Hamburger Button - Mobile Only */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg hover:bg-slate-700 transition-colors"
                    aria-label="Toggle menu"
                >
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white my-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                </button>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-4">
                    <Link href="/" className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
                        Home
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link href="/posts/create" className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium hover:-translate-y-0.5 hover:shadow-lg transition-all">
                                Create Post
                            </Link>
                            <div className="flex items-center gap-4">
                                <span className="text-slate-400 text-sm">👤 {user?.name}</span>
                                <button onClick={handleLogout} className="px-4 py-2 border border-slate-600 text-slate-400 rounded-lg hover:border-red-500 hover:text-red-500 transition-all">
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
                                Login
                            </Link>
                            <Link href="/register" className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-all">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 border-t border-slate-700' : 'max-h-0'}`}>
                <div className="px-6 py-4 flex flex-col gap-3 bg-slate-900">
                    <Link href="/" onClick={closeMenu} className="px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
                        Home
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link href="/posts/create" onClick={closeMenu} className="px-4 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium text-center">
                                Create Post
                            </Link>
                            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-700 mt-2">
                                <span className="text-slate-400 text-sm">👤 {user?.name}</span>
                                <button onClick={handleLogout} className="px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all">
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" onClick={closeMenu} className="px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-all">
                                Login
                            </Link>
                            <Link href="/register" onClick={closeMenu} className="px-4 py-3 rounded-lg bg-indigo-500 text-white font-medium text-center hover:bg-indigo-600 transition-all">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
