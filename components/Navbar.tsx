"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="bg-blue-600 text-white font-bold text-lg px-3 py-1 rounded-lg">
                        VD
                    </div>
                    <span className="font-bold text-gray-800 text-lg">
                        Vrit <span className="text-blue-600">Dashboard</span>
                    </span>
                </Link>

                {/* Right side */}
                <div className="flex items-center gap-4">
                    {/* Show back link if not on home */}
                    {!isHome && (
                        <Link
                            href="/"
                            className="text-sm text-blue-600 hover:underline flex items-center gap-1"
                        >
                            ← All Users
                        </Link>
                    )}

                    {/* Badge */}
                    <div className="bg-blue-50 text-blue-600 text-xs font-semibold 
          px-3 py-1 rounded-full border border-blue-200">
                        Frontend Trainee Task
                    </div>
                </div>

            </div>
        </nav>
    );
}