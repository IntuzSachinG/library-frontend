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

  // const [initialValues, setInitialValues] = useState<any>(null);

  const [initialValues, setInitialValues] = useState<Book | null>(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    const res = await getBooks({});
    // const found = res.data.data.find((b: any) => b.id === id);
      const found = res.data.data.find((b: Book) => b.id === id);

    if (found) {
      setInitialValues({
        id:found.id,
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
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white w-full max-w-2xl p-8 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">Edit Book</h2>

        <Formik
          initialValues={initialValues}
          enableReinitialize
          validationSchema={BookSchema}
          onSubmit={async (values, { setSubmitting }) => {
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
              // } catch (err) {
              //   alert("Update failed");
              // } finally {
              //   setSubmitting(false);
              // }
            } catch (err: any) {
              const message = err.response?.data?.message || "Update failed";
              // alert(message);
              toast.error(message);
            }
          }}
        >
          {({ isSubmitting, values }) => (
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
                  className="text-red-700 text-xs mt-1"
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
                  className="text-red-600 text-xs mt-1"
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
                    className="text-red-700 text-xs mt-1"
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
                  Current Image
                </label>
                <img src={values.image} className="h-32 mt-2 rounded" />
              </div>

              <div>
                <label className="block text-sm font-medium">
                  Change Image (optional)
                </label>
                {/* <input
                  type="file"
                  onChange={(e: any) => setFile(e.target.files[0])}
                /> */}

                <input
                  type="file"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    if (e.target.files && e.target.files[0]) {
                      setFile(e.target.files[0]);
                    }
                  }}
                />
              </div>

              {file && (
                <img src={URL.createObjectURL(file)} className="h-32 rounded" />
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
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
