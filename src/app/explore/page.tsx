"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL
  ? `${process.env.NEXT_PUBLIC_API_URL}/posts`
  : "http://localhost:4000/posts";

type Blog = {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  content: string;
  createdAt: string;
  author?: {
    email?: string;
  };
};

// categoriesList akan di-fetch dari backend

export default function ExplorePage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [filtered, setFiltered] = useState<Blog[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setUserEmail(localStorage.getItem("account"));
    }

    // Fetch categories from backend
    const API_CATEGORIES = process.env.NEXT_PUBLIC_API_URL
      ? `${process.env.NEXT_PUBLIC_API_URL}/categories`
      : "http://localhost:4000/categories";
    const fetchCategories = async () => {
      try {
        const res = await axios.get<string[]>(API_CATEGORIES);
        setCategoriesList(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();

    const fetchBlogs = async () => {
      try {
        const res = await axios.get<Blog[]>(API);
        const sorted = res.data.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setBlogs(sorted);
        setFiltered(sorted);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  useEffect(() => {
    const result = blogs.filter((blog) => {
      const matchSearch = blog.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        activeCategory === "All" ||
        blog.category.toLowerCase() === activeCategory.toLowerCase();
      return matchSearch && matchCategory;
    });
    setFiltered(result);
  }, [search, activeCategory, blogs]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-black text-4xl font-bold text-center mb-2">
          Explore Stories
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Discover inspiring content from our community of writers
        </p>

        <div className="max-w-xl mx-auto mb-6">
          <Input
            placeholder="🔍 Search articles..."
            className="text-gray-800 p-4 text-base"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {["All", ...categoriesList].map((cat) => {
            const count = blogs.filter(
              (b) =>
                cat === "All" || b.category.toLowerCase() === cat.toLowerCase()
            ).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border transition duration-200 cursor-pointer hover:shadow hover:scale-105 ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-white text-black border-gray-300 hover:bg-gray-100"
                }`}
              >
                {cat}{" "}
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white text-black"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <h2 className="text-black text-2xl font-bold mb-6">Featured Posts</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((blog) => (
            <Link key={blog.id} href={`/blog/${blog.id}`}>
              <Card className="overflow-hidden rounded-xl border transition duration-200 hover:shadow-lg cursor-pointer">
                <div className="relative">
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                  <div className="w-full h-48 bg-gray-200">
                    <img
                      src={blog.thumbnail}
                      alt={blog.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/400x200?text=no+image";
                      }}
                    />
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-blue-700 mb-1">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {blog.content.length > 120
                      ? blog.content.substring(0, 120) + "..."
                      : blog.content}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div>
                      <span className="mx-2 text-neutral-300">|</span>
                      📅 {new Date(blog.createdAt).toLocaleDateString("en-GB")}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
