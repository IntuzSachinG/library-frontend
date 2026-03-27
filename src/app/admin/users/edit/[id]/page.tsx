"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Formik, Form, Field } from "formik";
import { getUserWithBooks, updateUser } from "@/services/userService";
import { toast } from "react-toastify";
import { User } from "@/types";

export default function EditUser() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [initialValues, setInitialValues] = useState<User | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getUserWithBooks(id);
        setInitialValues(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [id]);

  if (!initialValues) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg font-semibold animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-xl p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Edit User
        </h1>

        <Formik
          enableReinitialize
          initialValues={{
            name: initialValues.name,
            email: initialValues.email,
            status: initialValues.status,
          }}
          onSubmit={async (values) => {
            try {
              await updateUser(id, values);
              toast.success("User Update Successfully");
              router.push("/admin/users");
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
                  Name
                </label>
                <Field
                  name="name"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Email
                </label>
                <Field
                  name="email"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 backdrop-blur-md border border-white/40 focus:ring-2 focus:ring-blue-500"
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
                      values.status === "active"
                        ? "text-green-700"
                        : "text-red-600"
                    }`}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Field>
                </div>
              </div>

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
                {isSubmitting ? "Updating..." : "Update User"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
