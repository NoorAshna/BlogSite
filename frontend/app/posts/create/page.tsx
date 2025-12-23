'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import RichTextEditor from '@/components/RichTextEditor';
import { usePostStore } from '@/store/postStore';

export default function CreatePostPage() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [formError, setFormError] = useState('');
    const { createPost, isLoading, error } = usePostStore();
    const router = useRouter();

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
            const post = await createPost(title, content);
            router.push(`/posts/${post._id}`);
        } catch (err) { }
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-background text-white">
                <div className="max-w-4xl mx-auto pt-8 px-6">
                    <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors mb-6">
                        ← Back to Home
                    </Link>

                    <h1 className="text-3xl font-bold mb-8 bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                        Create New Post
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
                                placeholder="Write your blog content here... Use the toolbar to format your text!"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-lg hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {isLoading ? 'Publishing...' : '✨ Publish Post'}
                        </button>
                    </form>
                </div>
            </div>
        </ProtectedRoute>
    );
}
