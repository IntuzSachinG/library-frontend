"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getBooks } from "@/services/bookService";
import BookCard from "@/components/BookCard";
import { useAuth } from "@/hooks/useAuth";

export default function AllBooksPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { user } = useAuth();

  const page = Number(searchParams.get("page")) || 1;
   const search = searchParams.get("search") || "";
//   const query = searchParams.get("search") || "";
  const sortField = searchParams.get("sort_by") || "created_at";
  const order = searchParams.get("order") || "DESC";

  const [books, setBooks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState(search);

  const updateUrl = (newParams: Record<string, string | number | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, value.toString());
      else params.delete(key);
    });
    router.push(`${pathname}?${params.toString()}`);
  };

//   const fetchBooks = async () => {
//     try {
//       const res = await getBooks({
//         page,
//         limit: 6,
//         // search: query.length >= 3 ? query : "",
//         //   search: query,
//         sort_by: sortField,
//         order,
//       });
//       setBooks(res.data.data);
//       setTotalPages(res.data.totalPages);
//     } catch (err) {
//       console.error("Failed to load books", err);
//     }
//   };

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

//   useEffect(() => {
//     fetchBooks();
//   }, [page, query, sortField, order]);

 useEffect(() => {
    fetchBooks();
  }, [page, search, sortField, order]);


//   const handleSearchChange = (val: string) => {
//     setSearchTerm(val);
//     if (val.length >= 3) {
//       updateUrl({ search: val, page: 1 });
    
//     } else if (val.length === 0) {
//       updateUrl({ search: null, page: 1 });
//     }
//   };

// const handleSearchChange = (val: string) => {
//     setSearchTerm(val);
//     if (val.length >= 3) {
//       updateUrl({ search: val, page: 1 });
    
//     } else if (val.length === 0) {
//       updateUrl({ search: null, page: 1 });
//     }
//   };

  return (
    // <div className="max-w-7xl mx-auto p-6">
    //   <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
    //     <h1 className="text-2xl font-bold">Explore Library</h1>
    // <div className="p-6">
    //   <div className="flex justify-between items-center mb-4">
    //     <h1 className="text-2xl font-bold">Explore Library</h1> 

    //     {/* <div className="w-full md:w-1/3">
    //       <input
    //         type="text"
    //         placeholder="Search (min. 3 characters)..."
    //         value={searchTerm}
    //         onChange={(e) => handleSearchChange(e.target.value)}
    //         className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
    //       />
    //     </div> */}

    //       <input
    //     type="text"
    //     placeholder="Search books..."
    //     value={search}
    //     onChange={(e) => {
    //       updateUrl({ search: e.target.value, page: 1 });
    //     }}
    //     className="border p-2 mb-4 w-full"
    //   />


    //     <div className="flex gap-2">
    //       <select
    //         value={sortField}
    //         onChange={(e) => updateUrl({ sort_by: e.target.value })}
    //         className="border p-2 rounded-lg"
    //       >
    //         <option value="created_at">Latest</option>
    //         <option value="title">Title</option>
    //         <option value="author">Author</option>
    //       </select>

    //       <select
    //         value={order}
    //         onChange={(e) => updateUrl({ order: e.target.value })}
    //         className="border p-2 rounded-lg"
    //       >
    //         <option value="DESC">DESC</option>
    //         <option value="ASC">ASC</option>
    //       </select>
    //     </div>
    //   </div>

    //   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    //     {books.length > 0 ? (
    //       books.map((book: any) => <BookCard key={book.id} book={book} />)
    //     ) : (
    //       <p className="col-span-full text-center py-10 text-gray-500">
    //         No books found.
    //       </p>
    //     )}
    //   </div>

    //   {totalPages > 1 && (
    //     <div className="flex justify-center items-center gap-4 mt-10">
    //       <button
    //         onClick={() => updateUrl({ page: page - 1 })}
    //         disabled={page === 1}
    //         className="px-4 py-2 bg-white border rounded-md disabled:opacity-50 hover:bg-gray-50"
    //       >
    //         Previous
    //       </button>

    //       <span className="text-sm font-medium">
    //         Page {page} of {totalPages}
    //       </span>

    //       <button
    //         onClick={() => updateUrl({ page: page + 1 })}
    //         disabled={page === totalPages}
    //         className="px-4 py-2 bg-white border rounded-md disabled:opacity-50 hover:bg-gray-50"
    //       >
    //         Next
    //       </button>
    //     </div>
    //   )}
    // </div>
     <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Manage Books</h1>
        {/* <Link
          href="/admin/books/create"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Book
        </Link> */}
      </div>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => {
        //   updateUrl({ search: e.target.value, page: 1 });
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

      {/* <div className="grid grid-cols-3 gap-4">
        {books.map((b: any) => (
          <BookCard key={b.id} book={b} isAdmin onDelete={handleDelete} />

        ))}
      </div> */}

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length > 0 ? (
          books.map((book: any) => <BookCard key={book.id} book={book} />)
        ) : (
          <p className="col-span-full text-center py-10 text-gray-500">
            No books found.
          </p>
        )}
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
//   );
// }
