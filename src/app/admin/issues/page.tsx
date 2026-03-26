"use client";

import { useSearchQuery } from "@/hooks/useSearchQuery";
import { getAllIssues, returnBook } from "@/services/issueService";
import { Issue, User } from "@/types";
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
    //  sortBy,
  } = useSearchQuery();

  // const sortBy = "created_at";

  // const [issues, setIssues] = useState<any[]>([]);
   const [issues, setIssues] = useState([]);
    // const [issues, setIssues] = useState<Issue | null>(null);
    // const [issues, setIssues] = useState<Issue[]>
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const load = async () => {
    try {
      setLoading(true);

      const res = await getAllIssues({
        page,
        limit: 5,
        search,
        // sortBy,

        // order,
        sort_by: sortField || "created_at",
        order: order || "ASC",
      });

      setIssues(res.data.data || []);
      setTotalPages(res.data.totalPages || 1);
    } catch (err) {
      console.error(err);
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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">All Issues</h1>
        {loading && (
          <span className="text-sm text-gray-500 animate-pulse">
            Updating...
          </span>
        )}
      </div>

      <input
        placeholder="Search by status..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        className="border p-2 mb-4 w-full max-w-sm rounded focus:outline-none focus:ring-2 focus:ring-black"
      />

      {/* <div className="flex gap-3 mb-4">
        <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div> */}

      <div className="flex gap-3 mb-4">
        <select
          value={sortField || "created_at"}
          onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="created_at">Date</option>
          <option value="status">Status</option>
          <option value="issueDate">Issue Date</option>
        </select>

        <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div>

      <div className="overflow-x-auto relative min-h-40">
        {loading && issues.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-gray-500 animate-pulse">Loading...</div>
          </div>
        )}

        <table className="w-full border bg-white shadow rounded-lg">
          <thead className="bg-gray-100 text-left text-sm">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Book</th>
              <th className="p-3">Issue Date</th>
              <th className="p-3">Return Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {issues.length > 0
              ? issues.map((i: any) => (
                  // ? issues.map((i: Issue) => (
                  <tr key={i.id} className="border-t hover:bg-gray-50">
                    <td className="p-3">
                      <p className="font-medium">{i.user?.name}</p>
                      <p className="text-xs text-gray-500">{i.user?.email}</p>
                    </td>

                    <td className="p-3">
                      <p className="font-medium">{i.book?.title}</p>
                      <p className="text-xs text-gray-500">{i.book?.author}</p>
                    </td>

                    <td className="p-3 text-sm">
                      {new Date(i.issueDate).toLocaleDateString()}
                    </td>

                    <td className="p-3 text-sm">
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

                    <td className="p-3">
                      {i.status === "issued" ? (
                        <button
                          onClick={() => handleReturn(i.id)}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                        >
                          Return
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">Completed</span>
                      )}
                    </td>
                  </tr>
                ))
              : !loading && (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-gray-500">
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
  );
}
