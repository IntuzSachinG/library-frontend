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

  // const [book, setBook] = useState<any>(null);
    const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await getBookById(id as string);
      setBook(res.data.data);
    } catch {
      alert("Failed to load book");
    }
  };

  const handleIssue = async () => {
    try {
      setLoading(true);
      await issueBook(id as string);
      toast.success("Book issued successfully");
      // alert("Book issued successfully");
      fetchBook();
    } catch (err: any) {
      // alert(err.response?.data?.message);
      const message = err.response?.data?.message;
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this book?")) return;

    try {
      await deleteBook(id as string);
      toast.success("Book Delete Successfully");
      router.push("/");
    } catch (err: any) {
      // alert(err.response?.data?.message);
      const message = err.response?.data?.message;
      toast.error(message);
    }
  };

  if (!book) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow">
      <img src={book.image} className="w-full h-80 object-cover rounded-lg" />

      <h1 className="text-2xl font-bold mt-4">{book.title}</h1>

      <p className="text-gray-600 mt-1">By {book.author}</p>

      <p className="mt-4 text-gray-700">{book.description}</p>

      <div className="mt-4 flex gap-4 items-center">
        <span className="text-sm">Quantity: {book.quantity}</span>

        {/* <span
          className={`px-2 py-1 rounded text-xs ${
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

      {user?.role === "student" && (
        <div className="mt-6">
          <button
            onClick={handleIssue}
            disabled={book.quantity <= 0 || loading}
            className={`px-4 py-2 rounded text-white ${
              book.quantity > 0
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            {loading ? "Issuing..." : "Issue Book"}
          </button>
        </div>
      )}

      {user?.role === "admin" && (
        <div className="flex gap-2 mt-6">
          <Link
            href={`/admin/books/edit/${book.id}`}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Edit
          </Link>

          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      )}
      
    </div>
  );
}
