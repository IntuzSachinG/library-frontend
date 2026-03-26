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
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name}</h1>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 shadow rounded">
            <p>Total Books</p>
            <h2 className="text-xl">{total}</h2>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <p>Active</p>
            <h2 className="text-xl">{active}</h2>
          </div>

          <div className="bg-white p-4 shadow rounded">
            <p>Returned</p>
            <h2 className="text-xl">{returned}</h2>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/my-books"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            <PiBooksBold />My Books
          </Link>

          <Link
            href="/profile"
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            <ImProfile />Profile
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  );
}
