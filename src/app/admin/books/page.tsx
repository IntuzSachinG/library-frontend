"use client";

import { useEffect, useState } from "react";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getBooks, deleteBook } from "@/services/bookService";
import BookCard from "@/components/BookCard";
import Link from "next/link";
import ProtectedRoute from "@/components/protectedRoute";
import { toast } from "react-toastify";

function AdminBooks() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") || "";
  const sortField = searchParams.get("sort_by") || "created_at";
  const order = searchParams.get("order") || "DESC";

  const [books, setBooks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const updateUrl = (newParams: Record<string, string | number>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(newParams).forEach(([key, value]) => {
      if (value) {
        params.set(key, value.toString());
      } else {
        params.delete(key);
      }
    });

    router.push(`${pathname}?${params.toString()}`);
  };

  const fetchBooks = async () => {
    try {
      const res = await getBooks({
        page,
        limit: 6,
        search,
        sort_by: sortField,
        order,
      });

      setBooks(res.data.data);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, [page, search, sortField, order]);

  const handleDelete = async (id: string) => {
    try {
      await deleteBook(id);
      toast.success("Book Delete Successfully");
      fetchBooks();
    } catch (err: any) {
      const message = err.response?.data?.message || "Delete failed";
      toast.error(message);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Books</h1>
        <Link
          href="/admin/books/create"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Book
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => {
          // updateUrl({ search: e.target.value, page: 1 });
           updateUrl({ search: e.target.value });
        }}
        className="border p-2 mb-4 w-full"
      />

      <div className="flex gap-2 mb-4">
        <select
          value={sortField}
          onChange={(e) => updateUrl({ sort_by: e.target.value })}
          className="border p-2"
        >
          <option value="created_at">Created</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
          <option value="quantity">Quantity</option>
        </select>

        <select
          value={order}
          onChange={(e) => updateUrl({ order: e.target.value })}
          className="border p-2"
        >
          <option value="DESC">DESC</option>
          <option value="ASC">ASC</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {books.map((b: any) => (
          <BookCard key={b.id} book={b} isAdmin onDelete={handleDelete} />
        ))}
      </div>

      <div className="flex justify-center gap-3 mt-6">
        <button
          onClick={() => updateUrl({ page: page - 1 })}
          disabled={page === 1}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => updateUrl({ page: page + 1 })}
          disabled={page === totalPages}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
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
