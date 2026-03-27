"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getBookById, deleteBook } from "@/services/bookService";
import { issueBook } from "@/services/issueService";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-toastify";
import { Book } from "@/types";

export default function BookDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await getBookById(id as string);
      setBook(res.data.data);
    } catch {
      toast.error("Failed to load book");
    }
  };

  const handleIssue = async () => {
    try {
      setLoading(true);
      await issueBook(id as string);
      toast.success("Book issued successfully");
      fetchBook();
    } catch (err: any) {
      const message = err.response?.data?.message;
      toast.error(message);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteBook(id as string);

      toast.success("Book deleted successfully");
      setShowDeleteModal(false);
      router.push("/");
    } catch (err: any) {
      const message = err.response?.data?.message;
      toast.error(message);
      setShowDeleteModal(false);
    } finally {
      setDeleting(false);
    }
  };

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg font-semibold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6 flex justify-center">
      <div
        className={`max-w-4xl w-full bg-white/30 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl overflow-hidden transition ${
          showDeleteModal ? "blur-sm pointer-events-none" : ""
        }`}
      >
        <img src={book.image} className="w-full h-80 object-cover" />

        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800">{book.title}</h1>

          <p className="mt-4 text-gray-700 leading-relaxed">
            {book.description}
          </p>

          <div className="mt-5 flex gap-4 items-center">
            <span className="text-sm text-gray-700">
              Quantity: {book.quantity}
            </span>

            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                book.status === "available"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {book.status}
            </span>
          </div>

          {user?.role === "student" && (
            <div className="mt-6">
              <button
                onClick={handleIssue}
                disabled={book.quantity <= 0 || loading}
                className={`px-6 py-2.5 rounded-xl text-white font-medium transition
                  ${
                    book.quantity <= 0 || loading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500/80 hover:bg-green-600"
                  }
                `}
              >
                {loading ? "Issuing..." : "Issue Book"}
              </button>
            </div>
          )}

          {user?.role === "admin" && (
            <div className="flex gap-3 mt-6">
              <Link
                href={`/admin/books/edit/${book.id}`}
                className="px-5 py-2.5 rounded-xl text-white bg-blue-500/80 hover:bg-blue-600 transition"
              >
                Edit
              </Link>

              <button
                onClick={() => setShowDeleteModal(true)}
                className="px-5 py-2.5 rounded-xl text-white bg-red-500/80 hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-xl animate-scaleIn">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Delete Book?
            </h2>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this book? This action cannot be
              undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600 disabled:opacity-50"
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
