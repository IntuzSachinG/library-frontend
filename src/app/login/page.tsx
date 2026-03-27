"use client";

import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { loginUser } from "@/services/authService";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-toastify";

const LoginSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  password: Yup.string().required("Password required"),
});

export default function Login() {
  const router = useRouter();
  const { setUser } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-200 via-purple-200 to-pink-200 p-6">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/40 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={async (values) => {
            try {
              const res = await loginUser(values);
              const user = res.data.data[0];

              setUser(user);
              toast.success("Login successfully");

              router.push(
                user.role === "admin" ? "/admin/dashboard" : "/user/dashboard",
              );
            } catch (err: any) {
              const message = err.response?.data?.message || "Login failed";
              toast.error(message);
            } 
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-5">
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

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 rounded-xl text-white font-semibold transition
                  ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-black/80 hover:bg-black"
                  }`}
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
