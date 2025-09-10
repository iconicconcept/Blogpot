//import Image from "next/image";

// type Blog = {
//   _id: string;
//   blogTitle: string;
//   subTitle: string;
//   description: string;
//   category: string;
//   time: string;
//   image: string; // Cloudinary image URL
// };

// async function getBlog(id: string): Promise<Blog | null> {
//   try {
//     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${id}`, {
//       cache: "no-store", // ensures fresh data
//     });

//     if (!res.ok) return null;
//     return res.json();
//   } catch (error) {
//     console.error(error);
//     return null;
//   }
// }

// export default async function BlogPage({ params }: { params: { id: string } }) {
//   const blog = await getBlog(params.id);

//   if (!blog) {
//     return <div className="p-10 text-center text-red-500">Blog not found!</div>;
//   }

//   return (
//     <article className="max-w-4xl mx-auto p-6">
//       {/* Title */}
//       <h1 className="text-4xl font-bold mb-2">{blog.blogTitle}</h1>

//       {/* Meta */}
//       <p className="text-gray-500 text-sm mb-4">
//         {blog.time} • {blog.category}
//       </p>

//       {/* Image */}
//       <Image
//         src={blog.image}
//         alt={blog.blogTitle}
//         width={800}
//         height={400}
//         className="rounded-xl mb-6"
//       />

//       {/* Subtitle */}
//       <h2 className="text-xl font-semibold mb-3">{blog.subTitle}</h2>

//       {/* Description */}
//       <p className="text-lg text-gray-700 leading-relaxed">
//         {blog.description}
//       </p>
//     </article>
//   );
// }


import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import axios from 'axios';

interface Blog {
  title: string;
  author: string;
  date: string;
  content: string;
  comments: { name: string; comment: string; date: string }[];
}

export async function getServerSideProps({ params }: { params: { slug: string } }) {
  const res = await axios.get(`http://localhost:3000/api/blogs/${params.slug}`);
  return { props: { blog: res.data } };
}

export default function BlogPost({ blog }: { blog: Blog }) {
  const router = useRouter();
  const [comment, setComment] = useState('');

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await axios.post(`http://localhost:3000/api/comments`, { blogId: router.query.slug, name: 'User', comment, date: new Date().toISOString() });
    setComment('');
    router.reload();
  };

  return (
    <div className="bg-white">
      <Head>
        <title>{blog.title} - QuickBlog</title>
      </Head>
      <header className="flex justify-between items-center px-8 py-4 bg-white">
        <div className="text-primary font-bold text-2xl">QuickBlog</div>
        <button className="bg-primary text-white px-4 py-2 rounded-full">Login →</button>
      </header>
      <article className="max-w-3xl mx-auto px-4 py-8">
        <p className="text-gray-600">{blog.date}</p>
        <h1 className="text-4xl font-bold mt-2">{blog.title}</h1>
        <p className="mt-4">A Simple Step-by-Step Guide to Managing Your Lifestyle</p>
        <p className="text-gray-600">by {blog.author}</p>
        <img src="/placeholder.jpg" alt="Blog image" className="w-full h-64 object-cover mt-4" />
        <div className="mt-8 prose" dangerouslySetInnerHTML={{ __html: blog.content }} />
        <div className="mt-8">
          <h3 className="font-bold">Comments ({blog.comments.length})</h3>
          {blog.comments.map((c, i) => (
            <div key={i} className="mt-4 border-t pt-4">
              <p className="font-bold">{c.name}</p>
              <p>{c.comment}</p>
              <p className="text-gray-600 text-sm">{c.date}</p>
            </div>
          ))}
          <form onSubmit={handleCommentSubmit} className="mt-8">
            <label className="block mb-2">Add a comment</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="w-full border p-2 rounded" rows={4} />
            <button type="submit" className="bg-primary text-white px-4 py-2 rounded mt-2">Submit</button>
          </form>
        </div>
        <div className="mt-8 text-center">
          <p>Share this article on social media</p>
          <div className="flex justify-center space-x-4 mt-2">
            <button>Twitter</button>
            <button>Facebook</button>
            <button>LinkedIn</button>
          </div>
        </div>
      </article>
      <footer className="bg-lightBg py-8 px-8 flex justify-between text-sm text-gray-600">
        {/* Same as homepage footer */}
      </footer>
    </div>
  );
}