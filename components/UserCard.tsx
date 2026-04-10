import { User } from "@/types";
import Link from "next/link";

interface UserCardProps {
    user: User;
}

export default function UserCard({ user }: UserCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-2 
    hover:shadow-lg transition-shadow duration-200">

            {/* Name */}
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>

            {/* Email */}
            <p className="text-gray-500 text-sm">📧 {user.email}</p>

            {/* Company */}
            <p className="text-gray-500 text-sm">🏢 {user.company.name}</p>

            {/* View Posts Button */}
            <Link
                href={`/users/${user.id}`}
                className="mt-3 text-center bg-blue-600 text-white py-2 px-4 
        rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
            >
                View Posts →
            </Link>
        </div>
    );
}