"use client";

import { useSearchQuery } from "@/hooks/useSearchQuery";
import { deleteBook, getBooks } from "@/services/bookService";
import { useEffect, useState } from "react";
import BookCard from "@/components/BookCard";
import Link from "next/link";
import { toast } from "react-toastify";
import { Book } from "@/types";
import { BiSolidBookAdd } from "react-icons/bi";
import { RiArrowDropDownLine } from "react-icons/ri";

export default function AdminBooks() {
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
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const res = await getBooks({
        page,
        limit: 3,
        search,
        sort_by: sortField,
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

  const handleDelete = async (id: string) => {
    const oldBooks = books;
    const updatedBooks = books.filter((b) => b.id !== id);
    setBooks(updatedBooks);
    try {
      await deleteBook(id);
      toast.success("Book Delete Successfully");
      // fetchBooks();
      if (updatedBooks.length === 0 && page > 1) {
        updateUrl({ page: page - 1 });
      } else {
        fetchBooks();
      }
    } catch (err: any) {
      const message = err.response?.data?.message || "Delete failed";
      toast.error(message);
      setBooks(oldBooks);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Manage Books</h1>

        <Link
          href="/admin/books/create"
          className="flex items-center gap-2 bg-black/80 text-white px-5 py-2 rounded-xl backdrop-blur-md hover:bg-black transition"
        >
          <BiSolidBookAdd size={20} />
          Add Book
        </Link>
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
              value={sortField}
              onChange={(e) => updateUrl({ sort_by: e.target.value, page: 1 })}
              className="p-3 pr-10 rounded-xl bg-white/60 border border-white/40 "
            >
              <option value="created_at">Created</option>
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
        <div className="text-center mb-4 text-gray-700 animate-pulse text-lg">
          Loading books...
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0
          ? books.map((b: Book) => (
              <BookCard
                key={b.id}
                book={b}
                isAdmin
                onDelete={handleDelete}
                refresh={fetchBooks}
              />
            ))
          : !loading && (
              <p className="col-span-full text-center text-gray-600">
                No books found
              </p>
            )}
      </div>

      <div className="flex justify-end gap-3 mt-8 items-center">
        <button
          disabled={page === 1}
          onClick={() => updateUrl({ page: page - 1 })}
          className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 hover:bg-white/80 disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm font-semibold text-gray-800">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => updateUrl({ page: page + 1 })}
          className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 hover:bg-white/80 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
