"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Formik, Form, Field } from "formik";
import { getUserWithBooks, updateUser } from "@/services/userService";

export default function EditUser() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [initialValues, setInitialValues] = useState<any>(null);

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

  if (!initialValues) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">

      <h1 className="text-xl font-bold mb-4">Edit User</h1>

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
            router.push("/admin/users");
          } catch (err: any) {
            alert(err.response?.data?.message || "Update failed");
          }
        }}
      >
        {() => (
          <Form className="space-y-4">

            <div>
              <label>Name</label>
              <Field
                name="name"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label>Email</label>
              <Field
                name="email"
                className="w-full border p-2 rounded"
              />
            </div>

            <div>
              <label>Status</label>
              <Field
                as="select"
                name="status"
                className="w-full border p-2 rounded"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Field>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Update User
            </button>

          </Form>
        )}
      </Formik>

    </div>
  );
}