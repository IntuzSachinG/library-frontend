"use client";

import { useEffect, useState } from "react";
import { getOwnProfile } from "@/services/userService";
import { useAuth } from "@/contexts/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (user) {
      getOwnProfile(user.id).then((res) => setData(res.data.data));
    }
  }, [user]);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-white shadow rounded max-w-md mx-auto">
      <p>Name: {data.name}</p>
      <p>Email: {data.email}</p>
      <p>Status: {data.status}</p>
    </div>
  );
}
