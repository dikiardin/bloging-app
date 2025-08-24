// app/_components/HeroSection.tsx
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center
                        bg-gradient-to-b from-white to-gray-50
                        text-center px-6">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        Share Your Stories
      </h1>
      <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
        A modern blogging platform designed for writers who value simplicity
        and beautiful content presentation.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/createBlog"
          className="border border-black text-black px-6 py-3 text-sm rounded-md hover:bg-gray-50 transition"
        >
          Create Blog
        </Link>
        <Link
          href="/signin"
          className="bg-black text-white px-6 py-3 text-sm rounded-md hover:bg-gray-800 transition"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}