"use client";

import { useEffect, useState } from "react";
import { getBooks, updateBook } from "@/services/bookService";
import { useParams, useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ProtectedRoute from "@/components/protectedRoute";
import { toast } from "react-toastify";
import { Book } from "@/types";

const BookSchema = Yup.object({
  title: Yup.string().required("Title is required"),
  author: Yup.string().required("Author is required"),
  description: Yup.string().required("Description is required"),
  quantity: Yup.number().min(0, "Must be >= 0").required("Quantity required"),
  status: Yup.string().required("Status required"),
});

function EditBookPage() {
  const { id } = useParams();
  const router = useRouter();

  const [initialValues, setInitialValues] = useState<Book | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    const res = await getBooks({});
    const found = res.data.data.find((b: Book) => b.id === id);

    if (found) {
      setInitialValues({
        id: found.id,
        title: found.title,
        author: found.author,
        description: found.description,
        quantity: found.quantity,
        status: found.status,
        image: found.image,
      });
    }
  };

  if (!initialValues) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg font-semibold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-2xl p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Edit Book
        </h2>

        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={BookSchema}
          onSubmit={async (values) => {
            try {
              const formData = new FormData();

              Object.entries(values).forEach(([key, value]) => {
                if (key !== "image") {
                  formData.append(key, String(value));
                }
              });

              if (file) {
                formData.append("image", file);
              }

              await updateBook(id as string, formData);
              toast.success("Book updated successfully");
              router.push("/admin/dashboard");
            } catch (err: any) {
              const message = err.response?.data?.message || "Update failed";
              toast.error(message);
            }
          }}
        >
          {({ isSubmitting, values }) => (
            <Form className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Title
                </label>
                <Field
                  name="title"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="title"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Author
                </label>
                <Field
                  name="author"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="author"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Description
                </label>
                <Field
                  as="textarea"
                  name="description"
                  rows={3}
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="description"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-800">
                    Quantity
                  </label>
                  <Field
                    type="number"
                    name="quantity"
                    className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40"
                  />
                  <ErrorMessage
                    name="quantity"
                    component="p"
                    className="text-red-500 text-xs mt-1"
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
                      
                      ${values.status === "available" ? "text-green-700" : "text-red-600"}
                      `}
                    >
                      <option value="available">Available</option>
                      <option value="unavailable">Unavailable</option>
                    </Field>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Current Image
                </label>
                <img
                  src={values.image}
                  className="h-32 mt-2 rounded-xl shadow-md border border-white/40"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Change Image (optional)
                </label>

                <input
                  type="file"
                  className="mt-2 w-full p-3 rounded-xl bg-white/50 border border-dashed border-white/50 cursor-pointer"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    if (e.target.files && e.target.files[0]) {
                      setFile(e.target.files[0]);
                    }
                  }}
                />
              </div>

              {file && (
                <img
                  src={URL.createObjectURL(file)}
                  className="h-32 rounded-xl shadow-md border border-white/40"
                />
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-xl text-white font-semibold transition
                ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-500/80 hover:bg-blue-600/90"
                }`}
              >
                {isSubmitting ? "Updating..." : "Update Book"}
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
      <EditBookPage />
    </ProtectedRoute>
  );
}
