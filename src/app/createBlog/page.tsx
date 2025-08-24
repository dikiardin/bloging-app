"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useRef, useState } from "react";
import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const API_POSTS = `${API_BASE}/posts`;
const API_CATEGORIES = `${API_BASE}/categories`;

type Blog = {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  content: string;
  published: boolean;
  authorId: number;
  createdAt: string;
};

export default function CreateBlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [tab, setTab] = useState<"create" | "manage">("create");
  const [loading, setLoading] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const thumbnailRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [chars, setChars] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [categoriesList, setCategoriesList] = useState<string[]>([]);

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get<string[]>(API_CATEGORIES);
      setCategoriesList(data);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get<Blog[]>(API_POSTS);
      setBlogs(
        data.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      );
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (tab === "manage") fetchBlogs();
  }, [tab]);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = titleRef.current?.value.trim();
    const category = selectedCategory;
    const thumbnail = thumbnailRef.current?.value.trim();
    const content = contentRef.current?.value.trim();

    if (!title || !category || !thumbnail || !content) {
      alert("All fields required!");
      return;
    }

    try {
      await axios.post(API_POSTS, {
        title,
        category,
        thumbnail,
        content,
        published: true,
      });

      alert("Published!");
      [titleRef, thumbnailRef, contentRef].forEach(
        (r) => r.current && (r.current.value = "")
      );
      setSelectedCategory("");
      setChars(0);
      setTab("manage");
      await fetchBlogs();
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Error publishing.");
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-black mb-2">
          Content Management
        </h1>
        <p className="text-black mb-6">
          Create new posts or manage your existing content
        </p>
        <div className="flex mb-8 bg-gray-100 rounded-lg overflow-hidden w-64">
          {(["create", "manage"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                tab === t
                  ? "bg-white text-black font-semibold"
                  : "text-black hover:text-black"
              }`}
            >
              {t === "create" ? "Create New" : "Manage Posts"}
            </button>
          ))}
        </div>

        {tab === "create" && (
          <Card className="p-8">
            <form onSubmit={onCreate} className="space-y-6">
              <h2 className="text-xl font-semibold text-black mb-4">
                Write Your Story
              </h2>
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Blog Title
                </label>
                <input
                  ref={titleRef}
                  placeholder="Enter an engaging title..."
                  className="w-full p-3 border border-gray-300 rounded-md text-black placeholder:text-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Category
                </label>
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-full p-3 border border-gray-300 rounded-md text-black bg-white">
                    <SelectValue placeholder="-- Select Category --" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoriesList.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Thumbnail URL
                </label>
                <input
                  ref={thumbnailRef}
                  placeholder="https://yourdomain.com/image.jpg"
                  className="w-full p-3 border border-gray-300 rounded-md text-black placeholder:text-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black mb-1">
                  Blog Content
                </label>
                <textarea
                  ref={contentRef}
                  rows={8}
                  onChange={(e) => setChars(e.target.value.length)}
                  placeholder="Start writing..."
                  className="w-full p-3 border border-gray-300 rounded-md text-black placeholder:text-black"
                />
                <p className="text-xs text-black mt-1">{chars} characters</p>
              </div>
              <div className="flex justify-between pt-6 border-t">
                <Button type="button" variant="outline">
                  Preview
                </Button>
                <Button type="submit" className="bg-black text-white">
                  Publish Post
                </Button>
              </div>
            </form>
          </Card>
        )}

        {tab === "manage" && (
          <div className="space-y-6">
            {loading ? (
              <p className="text-center text-black">Loading…</p>
            ) : blogs.length === 0 ? (
              <Card className="p-8 text-center text-black">
                No posts yet. Create one!
              </Card>
            ) : (
              blogs.map((blog) => (
                <Card
                  key={blog.id}
                  className="flex flex-col md:flex-row gap-6 p-6 items-start border border-gray-200 shadow-sm rounded-xl"
                >
                  <div className="w-full md:w-56 h-36 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden">
                    <img
                      src={
                        blog.thumbnail ||
                        "https://via.placeholder.com/300x200?text=no+image"
                      }
                      alt={blog.title || "No Title"}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/300x200?text=no+image";
                      }}
                    />
                  </div>
                  <div className="flex-1 w-full">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-black text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">
                        {blog.category}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-black mb-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3">
                      {blog.content.length > 120
                        ? blog.content.substring(0, 120) + "..."
                        : blog.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        📅{" "}
                        {new Date(blog.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          const newTitle = prompt("Edit Title", blog.title);
                          const newContent = prompt(
                            "Edit Content",
                            blog.content
                          );
                          if (!newTitle || !newContent) return;

                          axios
                            .patch(`${API_POSTS}/${blog.id}`, {
                              title: newTitle,
                              content: newContent,
                              category: blog.category,
                              published: blog.published,
                              thumbnail: blog.thumbnail,
                            })
                            .then(() => {
                              alert("Post updated!");
                              fetchBlogs();
                            })
                            .catch((err) => {
                              console.error(err);
                              alert("Error updating post.");
                            });
                        }}
                      >
                        ✏️ Edit
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => {
                          if (
                            !confirm(
                              "Are you sure you want to delete this post?"
                            )
                          )
                            return;

                          axios
                            .delete(`${API_POSTS}/${blog.id}`)
                            .then(() => {
                              alert("Post deleted!");
                              fetchBlogs();
                            })
                            .catch((err) => {
                              console.error(err);
                              alert("Error deleting post.");
                            });
                        }}
                      >
                        🗑️ Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
