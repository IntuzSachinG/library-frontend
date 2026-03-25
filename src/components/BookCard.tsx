"use client";

import { useAuth } from "@/contexts/AuthContext";
import { issueBook } from "@/services/issueService";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";

export default function BookCard({ book, isAdmin = false, onDelete }: any) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleIssue = async () => {
    try {
      setLoading(true);
      await issueBook(book.id);
      // alert("Book issued");
      toast.success("Book issued successfully")
    } catch (err: any) {
      // alert(err.response?.data?.message);
      const message = err.response?.data?.message;
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const isDisabled = book.quantity <= 0 || loading;

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <Link href={`/books/${book.id}`}>
        <img
          src={book.image}
          alt={book.title}
          className="h-48 w-full object-cover rounded-lg mb-3"
        />
      </Link>

      <h3 className="text-lg font-semibold">{book.title}</h3>
      <p className="text-sm text-gray-500">{book.author}</p>

      <p className="text-xs mt-2 text-gray-600 line-clamp-2">
        {book.description}
      </p>

      <div className="mt-2 flex justify-between items-center text-sm">
        <span className="text-gray-600">Qty: {book.quantity}</span>

        {/* <span
          className={`px-2 py-1 rounded-full text-xs ${
            book.quantity > 0
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {book.quantity > 0 ? "Available" : "Not Available"}
        </span> */}

        <span
          className={`px-2 py-1 rounded-full text-xs ${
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
            className="flex-1 text-center bg-blue-500 text-white py-1.5 rounded-lg hover:bg-blue-600 text-sm"
          >
            Edit
          </Link>

          <button
            onClick={() => {
              if (confirm("Delete this book?")) {
                onDelete(book.id);
              }
            }}
            className="flex-1 bg-red-500 text-white py-1.5 rounded-lg hover:bg-red-600 text-sm"
          >
            Delete
          </button>
        </div>
      )}

      {user?.role === "student" && (
        <button
          onClick={handleIssue}
          disabled={isDisabled}
          className={`w-full mt-3 py-2 rounded-lg text-white text-sm ${
            isDisabled
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {loading ? "Issuing..." : "Issue Book"}
        </button>
      )}
    </div>
  );
}


