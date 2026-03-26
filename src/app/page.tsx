"use client";

import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="h-[80vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-3xl font-bold mb-4">
        Welcome to Library Management System
      </h1>

      <p className="text-gray-600 mb-6">
        {user
          ? `Hello ${user.name}, explore books and manage your library.`
          : "Please login to continue"}
      </p>

      {user?.role === "user" && (
        <p className="text-blue-500">You can view and issue books.</p>
      )}

      {user?.role === "admin" && (
        <p className="text-green-500">You can manage books and users.</p>
      )}
    </div>
  );
}
