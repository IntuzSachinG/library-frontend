"use client";

import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { registerUser } from "@/services/authService";
import { toast } from "react-toastify";

const RegisterSchema = Yup.object({
  name: Yup.string().required("Name is required").matches(/^[^0-9]+$/, 'Name cannot contain numbers'),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password required"),
  // mobile: Yup.string().required("Mobile is required"),

  mobile: Yup.string()
    .nullable()
    .notRequired()
    .test("is-valid-mobile", "Invalid mobile number", (value) => {
      if (!value) return true;
      return /^\+?[1-9]\d{1,14}$/.test(value);
    }),
  gender: Yup.string().required("Gender is required"),
  birthdate: Yup.string().required("Birthdate is required"),
});

export default function Register() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-[90vh] bg-gray-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            mobile: "",
            gender: "",
            birthdate: "",
          }}
          validationSchema={RegisterSchema}
          onSubmit={async (values, { setSubmitting }) => {
            try {
              const payload = {
                ...values,
                mobile: values.mobile || null,
              };
              // await registerUser(values);
              await registerUser(payload);

              toast.success("User registered successfully");
              router.push("/login");
            } catch (err: any) {
              // alert(err.response?.data?.message || "Registration failed");
              const message =
                err.response?.data?.message || "Registration failed";
              toast.error(message);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <Field name="name" className="input mt-1" />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Email</label>
                <Field name="email" type="email" className="input mt-1" />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Password</label>
                <Field name="password" type="password" className="input mt-1" />
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Mobile</label>
                <Field name="mobile" className="input mt-1" />
                <ErrorMessage
                  name="mobile"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium">Gender</label>
                  <Field as="select" name="gender" className="input mt-1">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </Field>
                  <ErrorMessage
                    name="gender"
                    component="p"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Birthdate</label>
                  <Field type="date" name="birthdate" className="input mt-1" />
                  <ErrorMessage
                    name="birthdate"
                    component="p"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
              >
                {isSubmitting ? "Creating..." : "Register"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
