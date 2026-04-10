import { create } from "zustand";
import { User, Post, NewPost } from "@/types";

interface StoreState {
    // Users
    users: User[];
    setUsers: (users: User[]) => void;

    // Posts
    posts: Post[];
    setPosts: (posts: Post[]) => void;

    // Local new posts (saved in localStorage)
    localPosts: NewPost[];
    addLocalPost: (post: NewPost) => void;
    loadLocalPosts: () => void;
}

export const useStore = create<StoreState>((set) => ({
    // Users
    users: [],
    setUsers: (users) => set({ users }),

    // Posts
    posts: [],
    setPosts: (posts) => set({ posts }),

    // Local posts
    localPosts: [],

    addLocalPost: (post) =>
        set((state) => {
            const updated = [...state.localPosts, post];
            // Save to localStorage
            localStorage.setItem("localPosts", JSON.stringify(updated));
            return { localPosts: updated };
        }),

    loadLocalPosts: () => {
        const stored = localStorage.getItem("localPosts");
        if (stored) {
            set({ localPosts: JSON.parse(stored) });
        }
    },
}));