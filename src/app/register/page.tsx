"use client";

import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { registerUser } from "@/services/authService";
import { toast } from "react-toastify";

const RegisterSchema = Yup.object({
  name: Yup.string()
    .required("Name is required")
    .matches(/^[^0-9]+$/, "Name cannot contain numbers"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Minimum 6 characters")
    .required("Password required"),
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
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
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
          onSubmit={async (values) => {
            try {
              const payload = {
                ...values,
                mobile: values.mobile || null,
              };

              await registerUser(payload);

              toast.success("User registered successfully");
              router.push("/login");
            } catch (err: any) {
              const message =
                err.response?.data?.message || "Registration failed";
              toast.error(message);
            } 
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Name
                </label>
                <Field
                  name="name"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <ErrorMessage
                  name="name"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Email
                </label>
                <Field
                  name="email"
                  type="email"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Password
                </label>
                <Field
                  name="password"
                  type="password"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800">
                  Mobile (optional)
                </label>
                <Field
                  name="mobile"
                  className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <ErrorMessage
                  name="mobile"
                  component="p"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-800">
                    Gender
                  </label>
                  <Field
                    as="select"
                    name="gender"
                    className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                  >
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
                  <label className="text-sm font-semibold text-gray-800">
                    Birthdate
                  </label>
                  <Field
                    type="date"
                    name="birthdate"
                    className="w-full mt-2 p-3 rounded-xl bg-white/60 border border-white/40 backdrop-blur-md focus:ring-2 focus:ring-blue-500 outline-none"
                  />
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
                className={`w-full py-3 rounded-xl text-white font-semibold transition ${
                  isSubmitting
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-black/80 hover:bg-black"
                }`}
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
