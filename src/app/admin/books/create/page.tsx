"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { createBook } from "@/services/bookService";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ProtectedRoute from "@/components/protectedRoute";
import { toast } from "react-toastify";

const BookSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  author: Yup.string().required("Author is required"),
  description: Yup.string().required("Description is required"),
  quantity: Yup.number().min(0, "Must be >= 0").required("Quantity required"),
  status: Yup.string().required("Status required"),
});

function CreateBookPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div
        className="w-full max-w-2xl p-8 rounded-3xl 
        bg-white/30 backdrop-blur-xl border border-white/40 
        shadow-2xl"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Add New Book
        </h2>

        <Formik
          initialValues={{
            title: "",
            author: "",
            description: "",
            quantity: 1,
            status: "available",
          }}
          validationSchema={BookSchema}
          onSubmit={async (values) => {
            try {
              const formData = new FormData();

              Object.entries(values).forEach(([key, value]) => {
                formData.append(key, String(value));
              });

              if (file) {
                formData.append("image", file);
              }

              await createBook(formData);
              toast.success("Book created successfully");

              router.push("/admin/dashboard");
            } catch (err) {
              const message = "Image Field is required";
              toast.error(message);
            } 
          }}
        >
          {({ isSubmitting, values }) => (
            <Form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800">
                  Title
                </label>
                <Field
                  name="title"
                  placeholder="Enter book title"
                  className="w-full mt-2 p-3 rounded-xl 
                  bg-white/60 backdrop-blur-md 
                  border border-white/40 
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="title"
                  component="p"
                  className="text-red-600 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800">
                  Author
                </label>
                <Field
                  name="author"
                  placeholder="Enter author name"
                  className="w-full mt-2 p-3 rounded-xl 
                  bg-white/60 backdrop-blur-md 
                  border border-white/40 
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="author"
                  component="p"
                  className="text-red-600 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800">
                  Description
                </label>
                <Field
                  as="textarea"
                  name="description"
                  rows={3}
                  placeholder="Write short description..."
                  className="w-full mt-2 p-3 rounded-xl 
                  bg-white/60 backdrop-blur-md 
                  border border-white/40 
                  focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="description"
                  component="p"
                  className="text-red-600 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800">
                    Quantity
                  </label>
                  <Field
                    type="number"
                    name="quantity"
                    className="w-full mt-2 p-3 rounded-xl 
                    bg-white/60 backdrop-blur-md 
                    border border-white/40 
                    focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <ErrorMessage
                    name="quantity"
                    component="p"
                    className="text-red-600 text-xs mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-800">
                    Status
                  </label>

                  <div className="relative mt-2">
                    <Field
                      as="select"
                      name="status"
                      className={`w-full p-3 pr-10 rounded-xl 
                    bg-white/60 backdrop-blur-md border border-white/40 
                    
                    ${
                      values.status === "available"
                        ? "text-green-700"
                        : "text-red-600"
                    }`}
                    >
                      <option value="available">Available</option>
                      <option value="unavailable">Unavailable</option>
                    </Field>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800">
                  Upload Image
                </label>

                <input
                  type="file"
                  className="mt-2 w-full p-3 rounded-xl 
                  bg-white/50 backdrop-blur-md 
                  border border-dashed border-white/50 
                  cursor-pointer hover:bg-white/70 transition"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    if (e.target.files && e.target.files[0]) {
                      setFile(e.target.files[0]);
                    }
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-xl text-white font-semibold transition backdrop-blur-md
                  ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-500/80 hover:bg-green-600/90"
                  }`}
              >
                {isSubmitting ? "Creating..." : "Create Book"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ProtectedRoute requireAdmin>
      <CreateBookPage />
    </ProtectedRoute>
  );
}
