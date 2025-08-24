"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useAccountStore } from "@/lib/store/accountStore";
import { apiCall } from "@/app/helper/axios";

export default function Navbar() {
  const account = useAccountStore((state) => state.account);
  const setAccount = useAccountStore((state) => state.setAccount);

  async function keepLogin() {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const res = await apiCall.get("/auth/keep", {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.status === 200 && res.data && res.data.user) {
            setAccount(res.data.user.email);
            localStorage.setItem("account", res.data.user.email);
          }
        } catch (err) {
          console.error("Token invalid or expired", err);
          localStorage.removeItem("token");
          localStorage.removeItem("account");
          setAccount("");
        }
      } else {
        setAccount("");
      }
    }
  }

  useEffect(() => {
    keepLogin();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("account");
    localStorage.removeItem("token");
    setAccount("");
  };

  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b bg-white">
      <Link
        href="/"
        className="text-black text-xl font-semibold flex items-center gap-2"
      >
        <img
          src="https://img.icons8.com/?size=100&id=2025&format=png&color=000000"
          alt="logo"
          className="w-6 h-6"
        />
        <span>BlogPlatform</span>
      </Link>
      <div className="flex items-center gap-6">
        <Link
          href="/"
          className="text-black text-sm hover:underline flex items-center gap-2"
        >
          <img
            src="https://img.icons8.com/?size=100&id=73&format=png&color=000000"
            alt="home icon"
            className="w-4 h-4"
          />
          Home
        </Link>
        <Link
          href="/createBlog"
          className="text-black text-sm hover:underline flex items-center gap-2"
        >
          <img
            src="https://img.icons8.com/?size=100&id=2025&format=png&color=000000"
            alt="write icon"
            className="w-4 h-4"
          />
          Write
        </Link>
        <Link href="/explore" className="text-black text-sm hover:underline">
          Explore
        </Link>
        <Link href="#" className="text-black text-sm hover:underline">
          About
        </Link>
      </div>
      <div className="flex items-center gap-4">
        {account ? (
          <>
            <span className="text-black text-sm font-medium">{account}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 cursor-pointer text-white text-sm px-4 py-2 rounded-md hover:bg-red-600"
            >
              Log Out
            </button>
          </>
        ) : (
          <>
            <Link
              href="/signin"
              className="text-stone-700 text-sm hover:underline"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="bg-black text-white text-sm px-4 py-2 rounded-md"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
