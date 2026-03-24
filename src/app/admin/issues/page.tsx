"use client";

import { useEffect, useState } from "react";

import { getAllIssues, returnBook } from "@/services/issueService";
import ProtectedRoute from "@/components/protectedRoute";

export default function IssuesPage() {
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      const res = await getAllIssues();
      setIssues(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleReturn = async (id: string) => {
    try {
      await returnBook(id);
      load();
    } catch (err: any) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <ProtectedRoute requireAdmin={true}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">All Issues</h1>

        {loading ? (
          <p>Loading...</p>
        ) : issues.length === 0 ? (
          <p>No issues found</p>
        ) : (
          <div className="overflow-x-auto">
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
                {issues.map((i: any) => (
                  <tr key={i.id} className="border-t">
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
                          className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                        >
                          Return
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">Completed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
