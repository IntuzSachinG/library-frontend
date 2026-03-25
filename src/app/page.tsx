"use client";

import { useEffect, useState } from "react";
// import { getBooks } from "@/services/bookService";
import BookCard from "@/components/BookCard";
import { getBooks } from "@/services/bookService";

export default function Home() {
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await getBooks({});
      setBooks(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="p-6">Loading books...</p>;
  }

  if (books.length === 0) {
    return <p className="p-6">No books available</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">All Books</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map((b: any) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>
  );
}
