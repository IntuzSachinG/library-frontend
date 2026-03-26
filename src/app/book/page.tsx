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

  // const [books, setBooks] = useState<any[]>([]);
   const [books, setBooks] = useState([]);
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
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Explore Books</h1>
      </div>

      <input
        type="text"
        placeholder="Search books..."
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        // className="border p-2 mb-4 w-full rounded"
        className="border p-2 mb-4 w-full max-w-sm  rounded focus:outline-none focus:ring-2 focus:ring-black"
      />

      <div className="flex gap-3 mb-6">
        <select
          value={sortField || "created_at"}
          onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="created_at">Latest</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="quantity">Quantity</option>
        </select>

        <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value, page: 1 })}
          className="border p-2 rounded"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div>

      {loading && (
        <div className="text-center text-gray-500 mb-4 animate-pulse">
          Loading books...
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0
          // ? books.map((book: any) => <BookCard key=
          ? books.map((book: Book) => <BookCard key=
          {book.id} book={book} />)
          : !loading && (
              <p className="col-span-full text-center text-gray-500">
                No books found
              </p>
            )}
      </div>

      {/* <div className="flex justify-center items-center gap-4 mt-8"> */}
       <div className="flex justify-end gap-3 mt-6 items-center">
        <button
         disabled={page === 1}
          onClick={() => updateUrl({ page: page - 1 })}
          // disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm font-medium">
          Page {page} of {totalPages}
        </span>

        <button
        disabled={page === totalPages}
          onClick={() => updateUrl({ page: page + 1 })}
          // disabled={page === totalPages}
          className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
