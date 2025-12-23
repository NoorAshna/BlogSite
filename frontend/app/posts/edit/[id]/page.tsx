'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import RichTextEditor from '@/components/RichTextEditor';
import { usePostStore } from '@/store/postStore';
import { useAuthStore } from '@/store/authStore';

export default function EditPostPage() {
    const params = useParams();
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [formError, setFormError] = useState('');
    const [loaded, setLoaded] = useState(false);

    const { currentPost, isLoading, error, fetchPost, updatePost, clearCurrentPost } = usePostStore();
    const { user, checkAuth } = useAuthStore();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (params.id) {
            fetchPost(params.id as string);
        }
        return () => {
            clearCurrentPost();
        };
    }, [params.id, fetchPost, clearCurrentPost]);

    useEffect(() => {
        if (currentPost && !loaded) {
            setTitle(currentPost.title);
            setContent(currentPost.content);
            setLoaded(true);
        }
    }, [currentPost, loaded]);

    useEffect(() => {
        if (currentPost && user && currentPost.author._id !== user._id) {
            router.push(`/posts/${currentPost._id}`);
        }
    }, [currentPost, user, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError('');

        if (!title.trim()) {
            setFormError('Title is required');
            return;
        }

        if (!content.trim() || content === '<p><br></p>') {
            setFormError('Content is required');
            return;
        }

        try {
            await updatePost(params.id as string, title, content);
            router.push(`/posts/${params.id}`);
        } catch (err) { }
    };

    if (isLoading && !loaded) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-background text-white flex flex-col items-center justify-center">
                    <div className="w-12 h-12 border-4 border-slate-600 border-t-indigo-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-slate-400">Loading post...</p>
                </div>
            </ProtectedRoute>
        );
    }

    if (!currentPost && !isLoading) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen bg-background text-white">
                    <div className="max-w-4xl mx-auto pt-8 px-6">
                        <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-lg mb-4">
                            Post not found
                        </div>
                        <Link href="/" className="text-slate-400 hover:text-indigo-400 transition-colors">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-background text-white">
                <div className="max-w-4xl mx-auto pt-8 px-6">
                    <Link href={`/posts/${params.id}`} className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors mb-6">
                        ← Back to Post
                    </Link>

                    <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        Edit Post
                    </h1>

                    {(error || formError) && (
                        <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-lg mb-4 text-sm">
                            {formError || error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="bg-surface border border-slate-700 rounded-2xl p-8">
                        <div className="mb-6">
                            <label htmlFor="title" className="block mb-2 font-medium">Title</label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter an engaging title for your post"
                                required
                                className="w-full px-4 py-3 bg-background border border-slate-600 rounded-lg text-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block mb-2 font-medium">Content</label>
                            <RichTextEditor
                                value={content}
                                onChange={setContent}
                                placeholder="Write your blog content here..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isLoading ? 'Saving...' : '💾 Save Changes'}
                        </button>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
