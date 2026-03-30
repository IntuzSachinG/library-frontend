"use client";

import { useSearchQuery } from "@/hooks/useSearchQuery";
import { getBooks } from "@/services/bookService";
import { useEffect, useState } from "react";
import BookCard from "@/components/BookCard";
import { Book } from "@/types";

export default function AllBooksPage() {
  const {
    search,
    page,
    searchInput,
    setSearchInput,
    updateUrl,
    sortField,
    order,
  } = useSearchQuery();

  const [books, setBooks] = useState<Book[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const res = await getBooks({
        page,
        limit: 3,
        search,
        sort_by: sortField || "created_at",
        order,
      });

      setBooks(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [page, search, sortField, order]);

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-blue-200 via-purple-200 to-pink-200">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Explore Books</h1>
      </div>

      <div className="bg-white/30 backdrop-blur-xl border border-white/40 p-4 rounded-2xl shadow-md mb-6 flex flex-wrap gap-4 items-center">
        <input
          type="text"
          placeholder="Search books..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="p-3 rounded-xl bg-white/60 border border-white/40 focus:ring-2 focus:ring-blue-500 outline-none w-full max-w-sm"
        />

        <div className="flex gap-3">
          <div className="relative">
            <select
              value={sortField || "created_at"}
              onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
              className="p-3 pr-10 rounded-xl bg-white/60 border border-white/40 "
            >
              <option value="created_at">Latest</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="quantity">Quantity</option>
            </select>
          </div>

          <div className="relative">
            <select
              value={order}
              onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
              className="p-3 pr-10 rounded-xl bg-white/60 border border-white/40 "
            >
              <option value="DESC">DESC</option>
              <option value="ASC">ASC</option>
            </select>
          </div>
        </div>
      </div>

      {loading && (
        <div className="text-center text-gray-700 mb-4 animate-pulse">
          Loading books...
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0
          ? books.map((book) => (
              <BookCard key={book.id} book={book} refresh={fetchBooks} />
            ))
          : !loading && (
              <p className="col-span-full text-center text-gray-600">
                No books found
              </p>
            )}
      </div>

      <div className="flex justify-end gap-3 mt-6 items-center">
        <button
          disabled={page === 1}
          onClick={() => updateUrl({ page: page - 1 })}
          className="px-4 py-2 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md hover:bg-white/80 disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm font-semibold text-gray-800">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => updateUrl({ page: page + 1 })}
          className="px-4 py-2 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md hover:bg-white/80 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
