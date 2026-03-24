"use client";

import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "@/services/bookService";
import BookCard from "@/components/BookCard";

import ProtectedRoute from "@/components/protectedRoute";

function AdminBooks() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await getBooks();
    setBooks(res.data.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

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
      <div className="grid grid-cols-3 gap-4 mt-4">
        {books.map((b: any) => (
          <BookCard key={b.id} book={b} isAdmin onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute requireAdmin>
      <AdminBooks />
    </ProtectedRoute>
  );
}
