"use client";

import { useAuth } from "@/contexts/AuthContext";
import { getBooks } from "@/services/bookService";
import { issueBook } from "@/services/issueService";

import Link from "next/link";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function BookCard({
  book,
  isAdmin = false,
  onDelete,
  refresh,
}: any) {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleIssue = async () => {
    try {
      setLoading(true);

      await issueBook(book.id);

      toast.success("Book issued successfully");
      refresh();
    } catch (err: any) {
      const message = err.response?.data?.message;
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteConfirm = () => {
    if (!onDelete) return;
    onDelete(book.id);
    setShowDeleteModal(false);
  };

  const isDisabled = book.quantity <= 0 || loading;

  return (
    <>
      <div className="rounded-2xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-md  overflow-hidden flex flex-col group relative cursor-pointer transition-all duration-300 hover:shadow-lg hover:transform hover:scale-105">
        <Link href={`/books/${book.id}`}>
          <img
            src={book.image}
            alt={book.title}
            className="h-48 w-full object-cover"
          />
        </Link>

        <div className="p-4 flex flex-col flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>

          <p className="text-xs mt-2 text-gray-700 line-clamp-2">
            {book.description}
          </p>

          <div className="mt-3 flex justify-between items-center text-sm">
            <span className="text-gray-700">Qty: {book.quantity}</span>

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

          {isAdmin && (
            <div className="flex gap-2 mt-4">
              <Link
                href={`/admin/books/edit/${book.id}`}
                className="flex-1 text-center py-2 rounded-xl text-white text-sm bg-blue-500/80 hover:bg-blue-600 transition"
              >
                Edit
              </Link>

              <button
                onClick={() => setShowDeleteModal(true)}
                className="flex-1 py-2 rounded-xl text-white text-sm bg-red-500/80 hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          )}

          {user?.role === "student" && (
            <button
              onClick={handleIssue}
              disabled={isDisabled}
              className={`w-full mt-4 py-2.5 rounded-xl text-white text-sm font-medium transition
                ${
                  isDisabled
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500/80 hover:bg-green-600"
                }
              `}
            >
              {loading ? "Issuing..." : "Issue Book"}
            </button>
          )}
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />

          <div className="relative bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl p-6 w-[90%] max-w-sm animate-fadeIn">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              Delete Book
            </h2>

            <p className="text-sm text-gray-600 mb-5">
              Are you sure you want to delete this book? This action cannot be
              undone.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
