"use client";

import { useSearchQuery } from "@/hooks/useSearchQuery";
import { getAllIssues, returnBook, deleteIssue } from "@/services/issueService";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function IssuesPage() {
  const {
    search,
    page,
    searchInput,
    setSearchInput,
    updateUrl,
    sortField,
    order,
  } = useSearchQuery();

  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  // const [deleteId, setDeleteId] = useState<string | null>(null);

  const [deleting, setDeleting] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);

      const res = await getAllIssues({
        page,
        limit: 5,
        search,
        sort_by: sortField || "created_at",
        order: order || "ASC",
      });

      setIssues(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch {
      toast.error("Failed to load issues");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [page, search, sortField, order]);

  const handleReturn = async (id: string) => {
    try {
      await returnBook(id);
      toast.success("Book returned");
      load();
    } catch {
      toast.error("Return failed");
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;

    try {
      // await deleteIssue(deleteId);
      await deleteIssue(deleting);
      toast.success("Issue history deleted successfully");
      // setDeleteId(null);
      setDeleting(null);
      const res = await getAllIssues({
        page,
        limit: 5,
        search,
        sort_by: sortField || "created_at",
        order: order || "ASC",
      });

      const newTotalPages = res.data.totalPages || 1;

      if (page > newTotalPages) {
        updateUrl({ page: newTotalPages });
      } else {
        load();
      }

      // load();
    } catch {
      toast.error("Delete failed");
    }
  };

  const openDeleteModal = (id: string) => {
    setSelectedUserId(id);
    setShowDeleteModal(true);
  };

  // const handleDelete = async () => {
  //   if (!selectedUserId) return;

  //   try {
  //     setDeleting(true);
  //     await deleteIssue(selectedUserId);

  //     toast.success("History deleted");
  //     setShowDeleteModal(false);
  //     setSelectedUserId(null);
  //     load();
  //   } catch {
  //     toast.error("Delete failed");
  //     setShowDeleteModal(false);
  //   } finally {
  //     setDeleting(false);
  //   }
  // };

  return (
    // <div className="p-6">
    <div className="relative min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      {/* <h1 className="text-2xl font-bold mb-6">All Issues</h1> */}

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
          {/* <input
        placeholder="Search by status..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="border p-2 mb-4 w-full max-w-sm rounded focus:outline-none focus:ring-2 focus:ring-black"
      /> */}

          <input
            type="text"
            placeholder="Search by status..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="p-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-blue-500 outline-none w-full max-w-sm"
          />

          {/* <div className="flex gap-3 mb-4">
        <select
          value={sortField || "created_at"}
          onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="created_at">Date</option>
          <option value="status">Status</option>
          <option value="issueDate">Issue Date</option>
        </select> */}

          <div className="flex gap-3">
            <select
              value={sortField || "created_at"}
              onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
              className="p-3 rounded-xl bg-white/60 border border-white/40"
            >
              <option value="created_at">Date</option>
              <option value="status">Status</option>
              <option value="issueDate">Issue Date</option>
            </select>

            {/* <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div> */}
            <select
              value={order}
              onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
              className="p-3 rounded-xl bg-white/60 border border-white/40"
            >
              <option value="DESC">DESC</option>
              <option value="ASC">ASC</option>
            </select>
          </div>
        </div>

        {/* <div className="overflow-x-auto rounded-xl border bg-white shadow">

        {loading && (
          <div className="text-center py-6 text-gray-500 animate-pulse">
            Loading...
          </div>
        )} */}

        <div className="overflow-x-auto rounded-2xl border border-white/40 backdrop-blur-xl bg-white/30 shadow-md relative min-h-40">
          {loading && issues.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-gray-700 animate-pulse">Loading...</div>
            </div>
          )}

          <table className="w-full text-sm">
            <thead className="bg-white/40 text-left">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Book</th>
                <th className="p-4">Issue Date</th>
                <th className="p-4">Return Date</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {issues.length > 0
                ? issues.map((i) => (
                    // <tr key={i.id} className="border-t hover:bg-gray-50">

                    <tr
                      key={i.id}
                      className="border-t border-white/30 hover:bg-white/40 transition"
                    >
                      <td className="p-3">
                        <p className="font-medium">{i.user?.name}</p>
                        <p className="text-xs text-gray-500">{i.user?.email}</p>
                      </td>

                      <td className="p-3">
                        <p className="font-medium">{i.book?.title}</p>
                        <p className="text-xs text-gray-500">
                          {i.book?.author}
                        </p>
                      </td>

                      <td className="p-3">
                        {new Date(i.issueDate).toLocaleDateString()}
                      </td>

                      <td className="p-3">
                        {i.returnDate
                          ? new Date(i.returnDate).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="p-3">
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            i.status === "issued"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {i.status}
                        </span>
                      </td>

                      <td className="p-3 flex gap-2">
                        {i.status === "issued" && (
                          <button
                            onClick={() => handleReturn(i.id)}
                            className="bg-blue-500/90 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm transition"
                          >
                            Return
                          </button>
                        )}

                        {i.status === "returned" && (
                          <button
                            // onClick={() => setDeleteId(i.id)}
                            onClick={() => setDeleting(i.id)}
                            className="bg-red-500/90 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm transition"
                          >
                            Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                : !loading && (
                    <tr>
                      <td
                        colSpan={6}
                        className="p-10 text-center text-gray-500"
                      >
                        No issues found
                      </td>
                    </tr>
                  )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3 mt-6 items-center">
          <button
            disabled={page === 1}
            onClick={() => updateUrl({ page: page - 1 })}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => updateUrl({ page: page + 1 })}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* {deleteId && ( */}
      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            // onClick={() => setDeleteId(null)}
            onClick={() => setDeleting(null)}
          />

          <div className="relative bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-6 w-[90%] max-w-sm animate-fadeIn">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Delete Issue History
            </h2>

            <p className="text-sm text-gray-600 mb-5">
              This action cannot be undone. Do you want to delete this record?
            </p>

            <div className="flex justify-end gap-3">
              <button
                // onClick={() => setDeleteId(null)}
                onClick={() => setDeleting(null)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
