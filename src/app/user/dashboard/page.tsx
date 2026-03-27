"use client";

import { useEffect, useState } from "react";
import { getMyIssues } from "@/services/issueService";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/protectedRoute";
import { PiBooksBold } from "react-icons/pi";
import { ImProfile } from "react-icons/im";

export default function UserDashboard() {
  const { user } = useAuth();
  const [issues, setIssues] = useState<any[]>([]);

  useEffect(() => {
    getMyIssues().then((res) => setIssues(res.data.data));
  }, []);

  const total = issues.length;
  const active = issues.filter((i) => i.status === "issued").length;
  const returned = issues.filter((i) => i.status === "returned").length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Welcome, {user?.name}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="p-6 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 text-sm">Total Books</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-1">{total}</h2>
          </div>

          <div className="p-6 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 text-sm">Active</p>
            <h2 className="text-2xl font-bold text-yellow-700 mt-1">
              {active}
            </h2>
          </div>

          <div className="p-6 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-md hover:shadow-lg transition">
            <p className="text-gray-700 text-sm">Returned</p>
            <h2 className="text-2xl font-bold text-green-700 mt-1">
              {returned}
            </h2>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/my-books"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium bg-blue-500/80 hover:bg-blue-600 transition shadow"
          >
            <PiBooksBold size={18} />
            My Books
          </Link>

          <Link
            href="/profile"
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-white font-medium bg-gray-600/80 hover:bg-gray-700 transition shadow"
          >
            <ImProfile size={16} />
            Profile
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}
