"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import { getPostsByUserId, getUserById } from "@/lib/api";
import { Post, User } from "@/types";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import AddPostForm from "@/components/AddPostForm";

const POSTS_PER_PAGE = 5;

export default function UserPostsPage() {
    const { id } = useParams();
    const router = useRouter();
    const userId = Number(id);

    // Zustand store
    const { posts, setPosts, localPosts, loadLocalPosts } = useStore();

    // Local states
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [showForm, setShowForm] = useState(false);

    // Fetch user and posts
    useEffect(() => {
        async function fetchData() {
            setIsLoading(true);
            setError(null);
            try {
                // Fetch both at same time
                const [userData, postsData] = await Promise.all([
                    getUserById(userId),
                    getPostsByUserId(userId),
                ]);
                setUser(userData);
                setPosts(postsData);
            } catch (err) {
                setError("Something went wrong");
            } finally {
                setIsLoading(false);
            }
        }

        fetchData();
        loadLocalPosts(); // Load local posts from localStorage
    }, [userId]);

    // Combine API posts + local posts
    const allPosts: Post[] = [
        ...posts,
        ...localPosts.map((p, i) => ({
            id: 9999 + i,
            userId,
            title: p.title,
            body: p.body,
        })),
    ];

    // Pagination logic
    const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const currentPosts = allPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

    // Reset to page 1 when new post added
    const handlePostAdded = () => {
        setCurrentPage(1);
        setShowForm(false);
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 text-lg animate-pulse">Loading posts...</p>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-red-500 text-lg">{error}</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-4xl mx-auto">

                {/* Back Button */}
                <button
                    onClick={() => router.back()}
                    className="mb-6 text-blue-600 hover:underline text-sm flex items-center gap-1"
                >
                    ← Back to Users
                </button>

                {/* User Info Header */}
                {user && (
                    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
                        <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                        <p className="text-gray-500 text-sm mt-1">📧 {user.email}</p>
                        <p className="text-gray-500 text-sm">🏢 {user.company.name}</p>
                        <span className="mt-3 inline-block bg-blue-100 text-blue-700 
            text-xs font-semibold px-3 py-1 rounded-full">
                            {allPosts.length} Posts
                        </span>
                    </div>
                )}

                {/* Add Post Button */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-700">📝 Posts</h2>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg 
            hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                    >
                        {showForm ? "Cancel" : "+ Add New Post"}
                    </button>
                </div>

                {/* Add Post Form */}
                {showForm && (
                    <div className="mb-8">
                        <AddPostForm onSuccess={handlePostAdded} />
                    </div>
                )}

                {/* Posts Grid */}
                <div className="flex flex-col gap-4">
                    {currentPosts.map((post, index) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            index={startIndex + index}
                        />
                    ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
        </main>
    );
} 