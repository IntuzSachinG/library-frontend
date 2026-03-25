import API from "@/utils/api";

// export const getBooks = () => API.get("/books/get-books");

export const getBooks = (params: any) => {
  return API.get("/books/get-books", { params });
};

export const createBook = (data: FormData) =>
  API.post("/books/admin/create-book", data);

export const getBookById = (id: string) => API.get(`/books/book/${id}`);

export const updateBook = (id: string, data: any) =>
  API.put(`/books/admin/update-book/${id}`, data);

export const deleteBook = (id: string) =>
  API.delete(`/books/admin/delete-book/${id}`);
