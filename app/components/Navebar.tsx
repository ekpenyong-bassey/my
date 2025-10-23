"use client";
import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Next.js Routing</h1>
            <div className="space-x-4">
                <Link href="/" className="hover:underline">
                    Home
                </Link>
                <Link href="/about" className="hover:underline">
                    About
                </Link>
            </div>
        </nav>
    );
}
