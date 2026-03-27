"use client";

import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex items-center justify-center min-h-[70vh] bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Library Management System
        </h1>

        <p className="text-gray-700 mb-4">
          {user ? `Welcome back, ${user.name}` : "Please login to continue"}
        </p>

        {user?.role === "student" && (
          <p className="text-sm font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full inline-block">
            Browse and issue books
          </p>
        )}

        {user?.role === "admin" && (
          <p className="text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full inline-block">
            Manage books and users
          </p>
        )}

        <div className="border-t border-white/40 my-6" />

        {!user && (
          <p className="text-sm text-gray-600">
            Get started by logging into your account
          </p>
        )}
      </div>
    </div>
  );
}
