"use client";

import { useState, useEffect, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiCall } from "../helper/axios";

interface SignInError {
  email?: string;
  name?: string;
  password?: string;
}

export default function SignupPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState<SignInError>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError({});

    // Validasi sederhana sebelum ke backend
    if (!name) {
      setError((prev) => ({ ...prev, name: "*Name is required" }));
      return;
    }
    if (!email) {
      setError((prev) => ({ ...prev, email: "*Email is required" }));
      return;
    }
    if (!password || password.length < 6) {
      setError((prev) => ({
        ...prev,
        password: "*Password must be at least 6 characters",
      }));
      return;
    }

    try {
      await apiCall.post("/auth/signup", {
        name,
        email,
        password,
      });

      // sukses → arahkan ke pre-verify
      router.replace("/pre-verify");
    } catch (err: any) {
      const status = err.response?.status;
      const message = err.response?.data?.message;

      if (status === 400 && message === "Email already registered") {
        setError({ email: "*Email has registered" });
      } else if (status === 400 && message === "Name already registered") {
        setError({ name: "*Name already used" });
      }
    }
  };

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem("token")) {
      router.replace("/");
    }
  }, [router]);

  return (
    <main className="flex-1 flex items-center justify-center min-h-screen">
      <div className="flex flex-col gap-4 w-full max-w-md px-4">
        <h1 className="text-2xl font-bold text-center">Create your account</h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          Join our community and start writing
        </p>

        <form onSubmit={handleSubmit}>
          <Card className="p-6 bg-white dark:bg-gray-800 shadow-md">
            <div className="flex flex-col gap-4">
              {/* Full Name */}
              <div className="flex flex-col gap-1">
                <label>Full Name</label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                  required
                />
                <span className="text-red-400 italic text-sm">
                  {error.name}
                </span>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label>Email</label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                  required
                />
                <span className="text-red-400 italic text-sm">
                  {error.email}
                </span>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1">
                <label>Password</label>
                <div className="relative w-full">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="p-2 border border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-2 w-1 h-1 text-gray-500"
                  >
                    {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
                  </Button>
                </div>
                <span className="text-red-400 italic text-sm">
                  {error.password}
                </span>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="outline"
                className="w-full mt-2 bg-black text-white hover:bg-neutral-800"
              >
                Sign Up
              </Button>
            </div>
          </Card>
        </form>

        <div className="flex justify-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link href="/login" className="text-blue-500">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
