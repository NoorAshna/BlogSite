'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePostStore } from '@/store/postStore';
import { useAuthStore } from '@/store/authStore';

export default function PostDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { currentPost, isLoading, error, fetchPost, deletePost, clearCurrentPost } = usePostStore();
    const { user, isAuthenticated, checkAuth } = useAuthStore();
    const [deleting, setDeleting] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        checkAuth();
        setMounted(true);
    }, [checkAuth]);

    useEffect(() => {
        if (params.id) {
            fetchPost(params.id as string);
        }
        return () => {
            clearCurrentPost();
        };
    }, [params.id, fetchPost, clearCurrentPost]);

    const isOwner = mounted && isAuthenticated && user && currentPost && user._id === currentPost.author._id;

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this post?')) return;

        setDeleting(true);
        try {
            await deletePost(currentPost!._id);
            router.push('/');
        } catch (err) {
            setDeleting(false);
        }
    };

    const formattedDate = currentPost
        ? new Date(currentPost.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
        : '';

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                <p className="text-slate-400">Loading post...</p>
            </div>
        );
    }

    if (error || !currentPost) {
        return (
            <div className="min-h-screen bg-background text-white">
                <div className="max-w-4xl mx-auto pt-8 px-6">
                    <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg mb-4">
                        {error || 'Post not found'}
                    </div>
                    <Link href="/" className="text-slate-400 hover:text-indigo-400 transition-colors">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-white">
            <div className="max-w-4xl mx-auto pt-8 px-6">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors mb-6">
                    ← Back to Home
                </Link>

                <article>
                    <header className="mb-8">
                        <h1 className="text-4xl font-extrabold mb-4 leading-tight">{currentPost.title}</h1>
                        <div className="flex items-center gap-6 text-slate-400 text-sm pb-6 border-b border-slate-700">
                            <span>👤 {currentPost.author?.name || 'Unknown Author'}</span>
                            <span>📅 {formattedDate}</span>
                        </div>
                    </header>

                    {isOwner && (
                        <div className="flex gap-4 mb-8">
                            <Link
                                href={`/posts/edit/${currentPost._id}`}
                                className="px-6 py-3 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition-all"
                            >
                                ✏️ Edit Post
                            </Link>
                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="px-6 py-3 border border-red-500 text-red-500 rounded-lg font-medium hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
                            >
                                {deleting ? 'Deleting...' : '🗑️ Delete Post'}
                            </button>
                        </div>
                    )}

                    <div
                        className="bg-surface border border-slate-700 rounded-2xl p-10 ql-editor "

                        dangerouslySetInnerHTML={{ __html: currentPost.content }}
                    />
                </article>
            </div>
        </div>
    );
}
