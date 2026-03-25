"use client";

import { useEffect, useState } from "react";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getAllIssues, returnBook } from "@/services/issueService";
import ProtectedRoute from "@/components/protectedRoute";
import { toast } from "react-toastify";

export default function IssuesPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  
  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";
  const sortBy = searchParams.get("sortBy") || "created_at";
  const order = searchParams.get("order") || "DESC";
  const limit = 5;

  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  // 4. ADDED: Helper function to update the URL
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
      const res = await getAllIssues({
        page,
        limit,
        search,
        sortBy,
        order,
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
  }, [page, search, sortBy, order]);

  const handleReturn = async (id: string) => {
    setIssues((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: "returned", returnDate: new Date() } : i,
      ),
    );

    try {
      await returnBook(id);
      toast.success("Book return successfully");
    } catch (err: any) {
      const message = err.response?.data?.message || "Return failed";
      toast.error(message);
      load();
    }
  };

  return (
    <ProtectedRoute requireAdmin={true}>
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
          placeholder="Search by user, book, status..."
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
            <option value="created_at">Date</option>
            <option value="status">Status</option>
          </select>

          {/* <button
            onClick={() =>
              updateUrl({ order: order === "ASC" ? "DESC" : "ASC" })
            }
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
          {loading && issues.length === 0 && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10">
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
              {issues.length > 0 ? (
                issues.map((i: any) => (
                  <tr
                    key={i.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-3">
                      <p className="font-medium">{i.user?.name || "N/A"}</p>
                      <p className="text-xs text-gray-500">{i.user?.email}</p>
                    </td>
                    <td className="p-3">
                      <p className="font-medium">{i.book?.title || "N/A"}</p>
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
                          disabled={loading}
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 disabled:opacity-50"
                        >
                          Return
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">Completed</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-gray-500">
                    No issues found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end gap-3 mt-6 items-center">
          <button
            disabled={page === 1 || loading}
            onClick={() => updateUrl({ page: page - 1 })}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages || loading}
            onClick={() => updateUrl({ page: page + 1 })}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </ProtectedRoute>
  );
}
