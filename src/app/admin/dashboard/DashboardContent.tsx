"use client";

import { useEffect, useState } from "react";
import { getBooks, deleteBook, updateBook } from "@/services/bookService";
import Link from "next/link";
import { Book } from "@/types";
import { BiSolidBookAdd } from "react-icons/bi";

export default function DashboardContent() {
  // const [books, setBooks] = useState<any[]>([]);
   const [books, setBooks] = useState<Book | null>(null);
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
    // const available = data.filter((b: any) => b.status === "available").length;

     const available = data.filter((b:Book) => b.status === "available").length;

    setStats({ total, available });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      fetchBooks();
    } catch (err: any) {
      const message = err.response?.data?.message || "Delete failed";

      alert(message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white shadow p-4 rounded">
          Total Books: {stats.total}
        </div>
        <div className="bg-white shadow p-4 rounded">
          Available: {stats.available}
        </div>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Manage Books</h2>

        <Link
          href="/admin/books/create"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          <BiSolidBookAdd />Add Book
        </Link>
      </div>

      {/*  Book List */}
      {/* <div className="grid grid-cols-3 gap-4">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isAdmin
            onDelete={handleDelete}
          />
        ))}
      </div> */}
    </div>
  );
}
