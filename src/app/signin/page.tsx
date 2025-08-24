"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAccountStore } from "@/lib/store/accountStore";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { SignInSchema } from "./SignInSchema";
import Link from "next/link";
import { useEffect, useState } from "react";
import { apiCall } from "../helper/axios";

interface ISignInValue {
  email: string;
  password: string;
}

const SigninPage = () => {
  const router = useRouter();
  const addSignInHistory = useAccountStore((state) => state.addSignInHistory);
  const setAccount = useAccountStore((state) => state.setAccount);
  const account = useAccountStore((state) => state.account);

  const [loading, setLoading] = useState(true);

  async function keepLogin() {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const res = await apiCall.get("/auth/keep", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data && res.data.user) {
        const user = res.data.user;
        setAccount(user.email);
        localStorage.setItem("account", user.email);
      } else {
        throw new Error("User data not found in response");
      }
    } catch (err) {
      console.error("Token invalid or expired:", err);
      localStorage.removeItem("token");
      localStorage.removeItem("account");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    keepLogin();
  }, []); // 🔹 dipanggil hanya sekali saat mount

  // ✅ Sign in
  const onSignin = async (values: ISignInValue) => {
    try {
      const result = await apiCall.post("/auth/signin", {
        email: values.email,
        password: values.password,
      });

      if (result.status === 200) {
        const { token, user } = result.data;

        localStorage.setItem("token", token);
        localStorage.setItem("account", user.email); // simpan email

        setAccount(user.email);
        addSignInHistory(user.email);

        alert(`Welcome ${user.email}`);
        router.replace("/");
      }
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.error || "An error occurred during login.");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-black">Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-lg shadow-md border border-gray-100 p-8">
          <h1 className="text-3xl font-bold text-black mb-2">Welcome back</h1>
          <p className="text-sm text-black mb-8">
            Sign in to your account to continue writing
          </p>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={SignInSchema}
            onSubmit={onSignin}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Email
                  </label>
                  <Field
                    as={Input}
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-black focus:border-black text-black placeholder:text-gray-400"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-black mb-1">
                    Password
                  </label>
                  <Field
                    as={Input}
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full h-10 px-3 border border-gray-300 rounded-md focus:ring-1 focus:ring-black focus:border-black text-black placeholder:text-gray-400"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-10 bg-blue-600 text-white rounded-md hover:bg-gray-800"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </Button>
              </Form>
            )}
          </Formik>

          <p className=" text-black mt-6 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className=" text-black font-medium underline hover:no-underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SigninPage;
