"use client";

import { useEffect, useState } from "react";
import { getOwnProfile } from "@/services/userService";
import { useAuth } from "@/contexts/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setLoading(true);
      getOwnProfile(user.id)
        .then((res) => setData(res.data.data))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 animate-pulse">
        Loading profile...
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-black/80 text-white flex items-center justify-center text-2xl font-bold mb-4">
          {data.name?.charAt(0).toUpperCase()}
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-1">{data.name}</h2>

        <p className="text-gray-600 mb-4">{data.email}</p>

        <span
          className={`px-4 py-1 rounded-full text-sm font-medium ${
            data.status === "active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {data.status}
        </span>

        <div className="border-t border-white/40 my-6" />

        <div className="text-sm text-gray-700 space-y-2">
          <p>
            <span className="font-medium">Role:</span> {data.role}
          </p>
        </div>
      </div>
    </div>
  );
}
