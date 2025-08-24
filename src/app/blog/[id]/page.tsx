import axios from "axios";
import Image from "next/image";

interface IBlogDetailPageProps {
  params: { id: string };
}

interface Blog {
  id: number;
  title: string;
  thumbnail: string;
  content: string;
  createdAt: string;
  author?: {
    email?: string;
  };
}

const getDetail = async (id: string | number): Promise<Blog | null> => {
  try {
    const res = await axios.get(`http://localhost:4000/posts/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching post detail:", error);
    return null;
  }
};

export default async function BlogDetailPage({ params }: IBlogDetailPageProps) {
  const detail = await getDetail(params.id);

  if (!detail) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-neutral-400 text-lg">Blog not found.</span>
      </div>
    );
  }

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto mt-12 bg-white rounded-xl shadow-lg p-8 border border-neutral-200">
        <Image
          src={
            detail.thumbnail ||
            "https://via.placeholder.com/500x300?text=no+image"
          }
          width={500}
          height={300}
          alt="thumbnail"
          className="rounded-lg shadow-md object-cover"
        />

        <div className="flex items-center gap-4 text-sm text-neutral-500 mt-3">
          <span>
            📅 {new Date(detail.createdAt).toLocaleDateString("id-ID")}
          </span>
        </div>

        <h1 className="text-4xl font-extrabold mt-4">{detail.title}</h1>

        <div className="text-lg mt-4 leading-relaxed text-gray-800">
          {detail.content}
        </div>
      </div>
    </div>
  );
}
