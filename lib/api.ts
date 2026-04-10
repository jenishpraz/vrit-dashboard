import { User, Post } from "@/types";

const BASE_URL = "https://jsonplaceholder.typicode.com";

// Fetch all users
export async function getUsers(): Promise<User[]> {
    const res = await fetch(`${BASE_URL}/users`, {
        next: { revalidate: 60 }, // Next.js caching
    });

    if (!res.ok) {
        throw new Error("Failed to fetch users");
    }

    return res.json();
}

// Fetch posts by user ID
export async function getPostsByUserId(userId: number): Promise<Post[]> {
    const res = await fetch(`${BASE_URL}/posts?userId=${userId}`, {
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch posts");
    }

    return res.json();
}

// Fetch single user by ID
export async function getUserById(id: number): Promise<User> {
    const res = await fetch(`${BASE_URL}/users/${id}`, {
        next: { revalidate: 60 },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch user");
    }

    return res.json();
}