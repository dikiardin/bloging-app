// "use client";
// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import axios from "axios";

// interface IBlog {
//   ObjectId: string;
//   title: string;
//   thumbnail: string;
//   category: string;
//   content: string;
//   created: number;
// }

// function BlogDetailPage() {
//   const params = useParams();
//   const [detail, setDetail] = useState<any>(null);

//   const getDetail = async () => {
//     try {
//       const result = await axios.get(
//         `https://legitsmell-us.backendless.app/api/data/blogs?where=%60title%60%20%3D%20'${params.title}'`
//       );
//       console.log(result.data);
//       setDetail(result.data[0]);
//     } catch (error) {
//       console.log(error);
//     }
//   };
//   useEffect(() => {
//     getDetail();
//   }, []);
//   return (
//     <div>
//       <h1>Detail Page</h1>
//       {detail ? (
//         <div className="mt-24">
//           <img src={detail?.thumbnail} />
//           <h1 className="text-center justify-center text-5xl font-bold">
//             {detail?.title}
//           </h1>
//           <p className="text-center">{detail?.content}</p>
//         </div>
//       ) : (
//         ""
//       )}
//
//     </div>
//   );
// }

// export default BlogDetailPage;
