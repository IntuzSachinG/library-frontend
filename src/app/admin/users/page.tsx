"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getUsers, updateUserStatus, deleteUser } from "@/services/userService";

export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const pathname = usePathname();

  const load = async () => {
    try {
      setLoading(true);
      const res = await getUsers();

      if (res?.data?.data) {
        setUsers(res.data.data);
      } else {
        setUsers([]);
      }
    } catch (err) {
      console.error(err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [pathname]);

  const handleStatusToggle = async (id: string) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newStatus = user.status === "active" ? "inactive" : "active";

    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: newStatus } : u)),
    );

    try {
      await updateUserStatus(id, newStatus);
    } catch (err) {
      console.error(err);
      alert("Failed to update status");

      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, status: user.status } : u)),
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this user?")) {
      try {
        await deleteUser(id);

        setUsers((prev) => prev.filter((u) => u.id !== id));
      } catch (err) {
        console.error(err);
        alert("Failed to delete user");
      }
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      {loading ? (
        <p>Loading...</p>
      ) : users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg">
            <thead className="bg-gray-100 text-left text-sm">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u: any) => (
                <tr key={u.id} className="border-t">
                  <td className="p-3 font-medium">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="text-blue-600"
                    >
                      {u.name}
                    </Link>
                  </td>

                  <td className="p-3">{u.email}</td>

                  <td className="p-3 capitalize">{u.role}</td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        u.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>

                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => handleStatusToggle(u.id)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Toggle
                    </button>

                    <button
                      onClick={() => handleDelete(u.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>

                    <Link
                      href={`/admin/users/edit/${u.id}`}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
