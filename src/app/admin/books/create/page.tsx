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
  // image:Yup.string().required("Image Field is required")
});

function CreateBookPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Add New Book
        </h2>

        <Formik
          initialValues={{
            title: "",
            author: "",
            description: "",
            quantity: 1,
            status: "available",
            // image:"",
          }}
          validationSchema={BookSchema}
          onSubmit={async (values, { setSubmitting }) => {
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
              // alert("Failed to create book");
              // const message = "Failed to create book";
              const message = "Image Field is required";
              toast.error(message);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              <div>
                <label className="block text-sm font-medium">Title</label>
                <Field
                  name="title"
                  className="w-full mt-1 border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage
                  name="title"
                  component="p"
                  className="text-red-700 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Author</label>
                <Field
                  name="author"
                  className="w-full mt-1 border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage
                  name="author"
                  component="p"
                  className="text-red-600 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium">Description</label>
                <Field
                  as="textarea"
                  name="description"
                  rows={3}
                  className="w-full mt-1 border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage
                  name="description"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium">Quantity</label>
                  <Field
                    type="number"
                    name="quantity"
                    className="w-full mt-1 border p-2 rounded-lg"
                  />
                  <ErrorMessage
                    name="quantity"
                    component="p"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium">Status</label>
                  <Field
                    as="select"
                    name="status"
                    className="w-full mt-1 border p-2 rounded-lg"
                  >
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </Field>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Upload Image
                </label>
                {/* <input
                  type="file"
                  onChange={(e: any) => setFile(e.target.files[0])}
                  className="mt-1"
                /> */}

                 <input
                  type="file"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    if (e.target.files && e.target.files[0]) {
                      setFile(e.target.files[0]);
                      
                    }
                    // className="mt-1"
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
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
