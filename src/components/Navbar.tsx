"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logout Successfull");
      router.push("/login");
    } catch (err) {
      console.error("Logout failed");
    }
  };

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-lg font-semibold">
        Library System
      </Link>

      <div className="flex items-center gap-4">
        {!user && (
          <>
            <Link href="/login" className="hover:text-gray-600">
              Login
            </Link>

            <Link
              href="/register"
              className="bg-black text-white px-4 py-1.5 rounded-lg"
            >
              Register
            </Link>
          </>
        )}

        {user && (
          <>
            <span className="text-sm text-gray-600">Hi, {user.email}</span>

            {user.role === "admin" && (
              <>
                <Link href="/admin/dashboard">Dashboard</Link>
                <Link href="/admin/books">Books</Link>
                <Link href="/admin/users">Users</Link>
                <Link href="/admin/issues">Issues</Link>
              </>
            )}

            {user.role === "student" && (
              <>
                <Link href="/user/dashboard">Dashboard</Link>
                <Link href="/book">Books</Link>
                <Link href="/profile">Profile</Link>
                <Link href="/my-books">My Books</Link>
              </>
            )}

            <button
              onClick={handleLogout}
              
              className="bg-red-800 text-white px-3 py-1.5 rounded-lg"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
