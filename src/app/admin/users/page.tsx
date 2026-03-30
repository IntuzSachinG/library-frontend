"use client";

import { useSearchQuery } from "@/hooks/useSearchQuery";
import { getUsers, updateUserStatus, deleteUser } from "@/services/userService";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Link from "next/link";
import { User } from "@/types";

export default function Users() {
  const {
    search,
    page,
    searchInput,
    setSearchInput,
    updateUrl,
    sortField,
    order,
  } = useSearchQuery();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = async () => {
    try {
      setLoading(true);

      const res = await getUsers({
        page,
        limit: 5,
        search,
        sort_by: sortField || "name",
        order: order || "ASC",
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
  }, [page, search, sortField, order]);

  const handleStatusToggle = async (id: string) => {
    const user = users.find((u) => u.id === id);
    if (!user) return;

    const newStatus = user.status === "active" ? "inactive" : "active";

    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: newStatus } : u)),
    );

    try {
      await updateUserStatus(id, newStatus);
      toast.success("Status updated");
    } catch {
      toast.error("Failed to update");
      load();
    }
  };

  const openDeleteModal = (id: string) => {
    setSelectedUserId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    if (!selectedUserId) return;

    const oldUsers = users;

    const updatedUsers = users.filter((u) => u.id !== selectedUserId);
    setUsers(updatedUsers);

    try {
      setDeleting(true);
      await deleteUser(selectedUserId);

      toast.success("User delete successfully");
      if (updatedUsers.length === 0 && page > 1) {
        updateUrl({ page: page - 1 });
      } else {
        load();
      }
      setShowDeleteModal(false);
      setSelectedUserId(null);
      // load();
    } catch {
      toast.error("Delete failed");
      setUsers(oldUsers);
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="relative min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      <div
        className={`${showDeleteModal ? "blur-sm pointer-events-none" : ""}`}
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Users</h1>

          {loading && (
            <span className="text-sm text-gray-700 animate-pulse">
              Updating...
            </span>
          )}
        </div>

        <div className="bg-white/30 backdrop-blur-xl border border-white/40 p-4 rounded-2xl shadow-md mb-6 flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Search users..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="p-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-blue-500 outline-none w-full max-w-sm"
          />

          <div className="flex gap-3">
            <select
              value={sortField || "name"}
              onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
              className="p-3 rounded-xl bg-white/60 border border-white/40"
            >
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="created_at">Created</option>
            </select>

            <select
              value={order}
              onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
              className="p-3 rounded-xl bg-white/60 border border-white/40"
            >
              <option value="ASC">ASC</option>
              <option value="DESC">DESC</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/40 backdrop-blur-xl bg-white/30 shadow-md relative min-h-40">
          {loading && users.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-700 animate-pulse">Loading...</div>
            </div>
          )}

          <table className="w-full text-sm">
            <thead className="bg-white/40 text-left">
              <tr>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0
                ? users.map((u) => (
                    <tr
                      key={u.id}
                      className="border-t border-white/30 hover:bg-white/40 transition"
                    >
                      <td className="p-4 font-semibold text-gray-800">
                        <Link
                          href={`/admin/users/${u.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {u.name}
                        </Link>
                      </td>

                      <td className="p-4 text-gray-700">{u.email}</td>

                      <td className="p-4 capitalize">{u.role}</td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            u.status === "active"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-600"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>

                      <td className="p-4 flex gap-2 flex-wrap">
                        <button
                          onClick={() => handleStatusToggle(u.id)}
                          className="px-3 py-1 rounded-lg text-white text-sm bg-yellow-500/80 hover:bg-yellow-600"
                        >
                          Toggle
                        </button>

                        <button
                          onClick={() => openDeleteModal(u.id)}
                          className="px-3 py-1 rounded-lg text-white text-sm bg-red-500/80 hover:bg-red-600"
                        >
                          Delete
                        </button>

                        <Link
                          href={`/admin/users/edit/${u.id}`}
                          className="px-3 py-1 rounded-lg text-white text-sm bg-blue-500/80 hover:bg-blue-600"
                        >
                          Edit
                        </Link>
                      </td>
                    </tr>
                  ))
                : !loading && (
                    <tr>
                      <td
                        colSpan={5}
                        className="p-10 text-center text-gray-600"
                      >
                        No users found
                      </td>
                    </tr>
                  )}
            </tbody>
          </table>
        </div>

        <div className="flex gap-3 mt-6 items-center justify-end">
          <button
            disabled={page === 1}
            onClick={() => updateUrl({ page: page - 1 })}
            className="px-4 py-2 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md hover:bg-white/80 disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm font-semibold text-gray-800">
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => updateUrl({ page: page + 1 })}
            className="px-4 py-2 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md hover:bg-white/80 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl">
            <h2 className="text-lg font-semibold mb-2">Delete User?</h2>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this user?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-lg text-white bg-red-500 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
