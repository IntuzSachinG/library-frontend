"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getUsers, updateUserStatus, deleteUser } from "@/services/userService";
import { toast } from "react-toastify";

export default function Users() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";
  const sortBy = searchParams.get("sortBy") || "name";
  const order = searchParams.get("order") || "ASC";
  const limit = 5;

  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const updateUrl = (newParams: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value.toString());
      } else {
        params.delete(key);
      }
    });

    router.push(`${pathname}?${params.toString()}`);
  };

  const load = async () => {
    try {
      setLoading(true);
      const res = await getUsers({
        page,
        limit,
        search,
        sortBy,
        order,
      });

      setUsers(res?.data?.data || []);
      setTotalPages(res?.data?.totalPages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, search, sortBy, order]);

  const handleStatusToggle = async (id: string) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newStatus = user.status === "active" ? "inactive" : "active";

    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: newStatus } : u)),
    );

    try {
      await updateUserStatus(id, newStatus);
      toast.success(`User status updated to ${newStatus}`);
    } catch {
      toast.error("Failed to update status");
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, status: user.status } : u)),
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this user?")) {
      try {
        await deleteUser(id);
        toast.success("User deleted successfully");
        load();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        {loading && (
          <span className="text-sm text-gray-500 animate-pulse">
            Updating...
          </span>
        )}
      </div>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        // onChange={(e) => updateUrl({ search: e.target.value, page: 1 })}
         onChange={(e) => updateUrl({ search: e.target.value })}
        className="border p-2 mb-4 w-full max-w-sm rounded"
      />

      <div className="flex gap-3 mb-4">
        <select
          value={sortBy}
          onChange={(e) => updateUrl({ sortBy: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="name">Name</option>
          <option value="email">Email</option>
          <option value="created_at">Created</option>
        </select>

        {/* <button
          onClick={() => updateUrl({ order: order === "ASC" ? "DESC" : "ASC" })}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          {order}
        </button> */}

         <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value })}
          className="border p-2"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div>

      <div className="overflow-x-auto relative min-h-50">
        {loading && users.length === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
            <div className="text-gray-500 animate-pulse">Loading...</div>
          </div>
        )}

        <table className="w-full bg-white shadow rounded-lg transition">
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
            {users.length > 0 ? (
              users.map((u: any) => (
                <tr key={u.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3 font-medium">
                    <Link
                      href={`/admin/users/${u.id}`}
                      className="text-blue-600 hover:underline"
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
                      disabled={loading}
                      className="bg-yellow-500 text-white px-2 py-1 rounded text-sm hover:bg-yellow-600 disabled:opacity-50"
                    >
                      Toggle
                    </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      disabled={loading}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600 disabled:opacity-50"
                    >
                      Delete
                    </button>
                    <Link
                      href={`/admin/users/edit/${u.id}`}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-10 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex gap-3 mt-6 items-center justify-end">
        <button
          disabled={page === 1 || loading}
          onClick={() => updateUrl({ page: page - 1 })}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm">
          Page {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages || loading}
          onClick={() => updateUrl({ page: page + 1 })}
          className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
