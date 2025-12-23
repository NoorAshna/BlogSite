import { create } from 'zustand';
import { postsAPI } from '@/lib/api';

interface Author {
    _id: string;
    name: string;
    email: string;
}

interface Post {
    _id: string;
    title: string;
    content: string;
    author: Author;
    createdAt: string;
    updatedAt: string;
}

interface PostState {
    posts: Post[];
    currentPost: Post | null;
    isLoading: boolean;
    error: string | null;
    fetchPosts: () => Promise<void>;
    fetchPost: (id: string) => Promise<void>;
    createPost: (title: string, content: string) => Promise<Post>;
    updatePost: (id: string, title: string, content: string) => Promise<Post>;
    deletePost: (id: string) => Promise<void>;
    clearError: () => void;
    clearCurrentPost: () => void;
}

export const usePostStore = create<PostState>((set, get) => ({
    posts: [],
    currentPost: null,
    isLoading: false,
    error: null,

    fetchPosts: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await postsAPI.getAll();
            set({ posts: response.data, isLoading: false });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to fetch posts',
                isLoading: false
            });
        }
    },

    fetchPost: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await postsAPI.getById(id);
            set({ currentPost: response.data, isLoading: false });
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to fetch post',
                isLoading: false
            });
        }
    },

    createPost: async (title: string, content: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await postsAPI.create({ title, content });
            const newPost = response.data;
            set((state) => ({
                posts: [newPost, ...state.posts],
                isLoading: false
            }));
            return newPost;
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to create post',
                isLoading: false
            });
            throw error;
        }
    },

    updatePost: async (id: string, title: string, content: string) => {
        set({ isLoading: true, error: null });
        try {
            const response = await postsAPI.update(id, { title, content });
            const updatedPost = response.data;
            set((state) => ({
                posts: state.posts.map((p) => (p._id === id ? updatedPost : p)),
                currentPost: updatedPost,
                isLoading: false
            }));
            return updatedPost;
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to update post',
                isLoading: false
            });
            throw error;
        }
    },

    deletePost: async (id: string) => {
        set({ isLoading: true, error: null });
        try {
            await postsAPI.delete(id);
            set((state) => ({
                posts: state.posts.filter((p) => p._id !== id),
                currentPost: null,
                isLoading: false
            }));
        } catch (error: any) {
            set({
                error: error.response?.data?.message || 'Failed to delete post',
                isLoading: false
            });
            throw error;
        }
    },

    clearError: () => set({ error: null }),
    clearCurrentPost: () => set({ currentPost: null })
}));
