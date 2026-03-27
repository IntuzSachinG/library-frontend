"use client";

import { useEffect, useState } from "react";
import { getMyIssues, returnBook, deleteIssue } from "@/services/issueService";
import { toast } from "react-toastify";
import ConfirmModal from "@/components/ConfirmModal";

export default function MyBooks() {
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getMyIssues();
      setIssues(res.data.data || []);
    } catch {
      toast.error("Failed to load books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleReturn = async (id: string) => {
    setIssues((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: "returned", returnDate: new Date() } : i,
      ),
    );

    try {
      await returnBook(id);
      toast.success("Book returned successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message);
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const prevState = [...issues];

    setIssues((prev) => prev.filter((i) => i.id !== deleteId));

    try {
      await deleteIssue(deleteId);
      toast.success("Issue history deleted successfully");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed");
      setIssues(prevState);
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Books</h1>

      <div className="overflow-x-auto rounded-2xl border border-white/40 backdrop-blur-xl bg-white/30 shadow-md">
        {loading && (
          <div className="text-center py-6 text-gray-700 animate-pulse">
            Loading...
          </div>
        )}

        <table className="w-full text-sm">
          <thead className="bg-white/40 text-left">
            <tr>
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
                  <tr
                    key={i.id}
                    className="border-t border-white/30 hover:bg-white/40 transition"
                  >
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={i.book?.image}
                        className="h-16 w-12 object-cover rounded"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">
                          {i.book?.title}
                        </p>
                        <p className="text-xs text-gray-600">
                          {i.book?.author}
                        </p>
                      </div>
                    </td>

                    <td className="p-4 text-gray-700">
                      {new Date(i.issueDate).toLocaleDateString()}
                    </td>

                    <td className="p-4 text-gray-700">
                      {i.returnDate
                        ? new Date(i.returnDate).toLocaleDateString()
                        : "-"}
                    </td>

                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          i.status === "issued"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {i.status}
                      </span>
                    </td>

                    <td className="p-4">
                      {i.status === "issued" ? (
                        <button
                          onClick={() => handleReturn(i.id)}
                          className="px-4 py-1.5 rounded-lg text-white text-sm bg-blue-500/80 hover:bg-blue-600 transition"
                        >
                          Return
                        </button>
                      ) : (
                        <div className="flex gap-2 items-center">
                          <span className="text-gray-500 text-sm">
                            Completed
                          </span>

                          <button
                            onClick={() => setDeleteId(i.id)}
                            className="px-3 py-1 rounded-lg text-white text-xs bg-red-500 hover:bg-red-600 transition"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              : !loading && (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-600">
                      No books found
                    </td>
                  </tr>
                )}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={!!deleteId}
        title="Delete History"
        message="Are you sure you want to delete this record?"
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
