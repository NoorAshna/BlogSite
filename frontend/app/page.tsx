'use client';

import { useEffect } from 'react';
import { usePostStore } from '@/store/postStore';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

export default function Home() {
    const { posts, isLoading, error, fetchPosts } = usePostStore();

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    return (
        <div className="min-h-screen bg-background text-white">
            {/* Hero Section */}
            <section className="text-center py-16 bg-gradient-to-b from-background to-surface">
                <div className="max-w-6xl mx-auto px-6">
                    <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        Welcome to BlogSite
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Discover amazing stories, insights, and ideas from writers around the world.
                        Share your thoughts and connect with a community of passionate readers.
                    </p>
                </div>
            </section>

            {/* Posts Section */}
            <div className="max-w-6xl mx-auto px-6 py-8">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                        <div className="w-12 h-12 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                        <p>Loading posts...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg">
                        {error}
                    </div>
                ) : posts.length === 0 ? (
                    <div className="text-center py-16 text-slate-400">
                        <h2 className="text-2xl font-bold text-white mb-2">No posts yet</h2>
                        <p className="mb-6">Be the first to share your story!</p>
                        <Link href="/register" className="inline-block px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium">
                            Get Started
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post) => (
                            <PostCard key={post._id} {...post} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
