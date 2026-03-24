export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "student";
}

export interface Book {
  id: string;
  title: string;
  author: string;
  image: string;
  description: string;
  quantity: number;
  status: "available" | "unavailable";
}

export interface Issue {
  id: string;
  bookId: string;
  userId: string;
  status: "issued" | "returned";
}
