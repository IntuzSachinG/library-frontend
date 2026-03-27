"use client";

import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "@/services/bookService";
import Link from "next/link";
import { Book } from "@/types";
import { BiSolidBookAdd } from "react-icons/bi";

export default function DashboardContent() {
  const [books, setBooks] = useState<Book[]>([]);

  const [stats, setStats] = useState({
    total: 0,
    available: 0,
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await getBooks({});
    const data = res.data.data;

    setBooks(data);

    const total = data.length;
    const available = data.filter((b: Book) => b.status === "available").length;

    setStats({ total, available });
  };

  // const handleDelete = async (id: string) => {
  //   try {
  //     await deleteBook(id);
  //     fetchBooks();
  //   } catch (err: any) {
  //     const message = err.response?.data?.message || "Delete failed";
  //     alert(message);
  //   }
  // };

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>

        <Link
          href="/admin/books/create"
          className="flex items-center gap-2 bg-black/80 text-white px-5 py-2 rounded-xl backdrop-blur-md hover:bg-black transition"
        >
          <BiSolidBookAdd size={20} />
          Add Book
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-md">
          <p className="text-sm text-gray-700">Total Books</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            {stats.total}
          </h2>
        </div>

        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-md">
          <p className="text-sm text-gray-700">Available Books</p>
          <h2 className="text-3xl font-bold text-green-700 mt-2">
            {stats.available}
          </h2>
        </div>
      </div>

      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Manage Books</h2>
      </div>

      <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-4 shadow-md">
        {books.length > 0 ? (
          <div className="space-y-3">
            {books.slice(0, 5).map((book) => (
              <div
                key={book.id}
                className="flex justify-between items-center bg-white/60 p-3 rounded-xl"
              >
                <div>
                  <p className="font-semibold text-gray-800">{book.title}</p>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>

                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    book.status === "available"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {book.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center">No books found</p>
        )}
      </div>
    </div>
  );
}
