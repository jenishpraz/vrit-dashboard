"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { getUsers } from "@/lib/api";
import { User } from "@/types";
import UserCard from "@/components/UserCard";
import SearchBar from "@/components/SearchBar";

export default function HomePage() {
  // Zustand store
  const { users, setUsers } = useStore();

  // Local states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch users on mount
  useEffect(() => {
    async function fetchUsers() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (err) {
        setError("Something went wrong");
      } finally {
        setIsLoading(false);
      }
    }

    // Only fetch if not already in store
    if (users.length === 0) {
      fetchUsers();
    }
  }, []);

  // Client-side filtering
  const filteredUsers: User[] = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg animate-pulse">Loading users...</p>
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

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-800">👥 User Dashboard</h1>
        <p className="text-gray-500">Browse users and view their posts</p>

        {/* Search Bar */}
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Result count */}
        <p className="text-sm text-gray-400">
          Showing {filteredUsers.length} of {users.length} users
        </p>
      </div>

      {/* User Grid */}
      {filteredUsers.length === 0 ? (
        <div className="text-center text-gray-400 mt-20">
          No users found for "{searchQuery}"
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 
        lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </main>
  );
}