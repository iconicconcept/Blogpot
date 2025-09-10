"use client";
// import React, { useState } from "react";
// import BlogCard from "../../components/BlogCard";
import type { BlogTypeCard } from "../../components/BlogCard";
import SearchForm from "../../components/SearchForm";
import BlogAvailability from "../../components/BlogAvailability";
import { Star } from "lucide-react";

// const posts: BlogTypeCard[] = [
//   {
//     _id: "1",
//     _createdAt: "Yesterday",
//     views: 55,
//     category: "Robots",
//     title: "We Robots",
//   },
//   {
//     _id: "2",
//     _createdAt: "Today",
//     views: 100,
//     category: "AI",
//     title: "AI Revolution",
//   },
// ];

// export default function Home() {
//   const [query, setQuery] = useState("");
//   const [filteredPosts, setFilteredPosts] = useState(posts);

//   const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const q = query.trim().toLowerCase();
//     setFilteredPosts(
//       posts.filter(
//         (post) =>
//           post.title.toLowerCase().includes(q) ||
//           post.category.toLowerCase().includes(q)
//       )
//     );
//   };

//   return (
//     <>
//       <section className="max-w-500 px-5 md:px-10 lg:px-18 py-10 hero-background">
//         <div className="h-max lg:h-[70vh] flex flex-col gap-7 mb-5 lg:mb-0 items-center justify-center">
//           <div className="py-1 mb-2 flex items-center px-4 rounded-full text-[10px] font-medium border-gray-400 hover:border-gray-600 text-[#5044E5] bg-gray-200">
//             <span>AI POWERED</span>
//             <Star className="ml-1 h-2 w-2 animate-pulse" />
//           </div>
//           <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-center leading-tight">
//             <span className="text-[#5044E5]">BLOG</span> THE HOT THOUGHT <br />{" "}
//             YOU`VE GOT
//           </h1>
//           <p className="text-gray-500 text-sm text-center leading-tighter max-w-sm md:max-w-xl">
//             This is your space to think out loud, to share what matters, and to
//             write without filters. Whether it`s one word or a thousand, your
//             story starts right here
//           </p>
//           <SearchForm
//             query={query}
//             setQuery={setQuery}
//             handleSearch={handleSearch}
//           />
//         </div>
//       </section>

//       <BlogAvailability query={query} filteredPosts={filteredPosts} />
//     </>
//   );
// }

import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import axios from 'axios';

type Blog = {
  id: number;
  title: string;
  category: string;
  image: string;
  excerpt: string;
};

export async function getServerSideProps() {
  const res = await axios.get('http://localhost:3000/api/blogs');
  const blogs: Blog[] = res.data;
  return { props: { blogs } };
}

export default function Home({ blogs }: { blogs: Blog[] }) {
  const [search, setSearch] = useState('');

  return (
    <div className="bg-white">
      <Head>
        <title>QuickBlog</title>
      </Head>
      <header className="flex justify-between items-center px-8 py-4 bg-white">
        <div className="text-primary font-bold text-2xl">QuickBlog</div>
        <button className="bg-primary text-white px-4 py-2 rounded-full">Login →</button>
      </header>
      <section className="text-center py-16 bg-gradient-to-b from-lightBg to-white">
        <h1 className="text-5xl font-bold text-primary">Your own blogging platform.</h1>
        <p className="mt-4 text-gray-600">This is your space to think out loud, to share what matters, and to write without filters. Whether it&apos;s one word or a thousand, your story starts right here.</p>
        <div className="mt-8 flex justify-center">
          <input type="text" placeholder="Search blogs" className="border rounded-l-full px-4 py-2 w-64" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="bg-primary text-white px-4 py-2 rounded-r-full">Search</button>
        </div>
        <div className="mt-4 flex justify-center space-x-4">
          <button className="bg-primary text-white px-4 py-1 rounded-full">All</button>
          <button className="text-gray-600 px-4 py-1">Technology</button>
          <button className="text-gray-600 px-4 py-1">Startup</button>
          <button className="text-gray-600 px-4 py-1">Lifestyle</button>
          <button className="text-gray-600 px-4 py-1">Finance</button>
        </div>
      </section>
      <section className="grid grid-cols-4 gap-4 px-8">
        {blogs.map(blog => (
          <Link href={`/blog/${blog.id}`} key={blog.id}>
            <div className="bg-white rounded-lg shadow p-4 cursor-pointer">
              <img src={blog.image || '/placeholder.jpg'} alt={blog.title} className="w-full h-32 object-cover rounded" />
              <span className="mt-2 inline-block bg-lightBg text-primary px-2 py-1 rounded">{blog.category}</span>
              <h3 className="mt-2 font-bold">{blog.title}</h3>
              <p className="text-gray-600 text-sm">{blog.excerpt}</p>
            </div>
          </Link>
        ))}
      </section>
      <section className="text-center py-16 bg-lightBg">
        <h2 className="text-3xl font-bold">Never Miss a Blog!</h2>
        <p className="mt-2 text-gray-600">Subscribe to get the latest, new tech, and exclusive news.</p>
        <div className="mt-4 flex justify-center">
          <input type="email" placeholder="Enter your email id" className="border rounded-l-full px-4 py-2 w-64" />
          <button className="bg-primary text-white px-4 py-2 rounded-r-full uppercase">Subscribe</button>
        </div>
      </section>
      <footer className="bg-lightBg py-8 px-8 flex justify-between text-sm text-gray-600">
        <div>
          <div className="text-primary font-bold">QuickBlog</div>
          <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum unde quaerat eveniet cumque accusamus atque qui error enim fugiat?</p>
        </div>
        <div>
          <h4 className="font-bold">Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Best Sellers</li>
            <li>Offers & Deals</li>
            <li>Contact Us</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Need Help?</h4>
          <ul>
            <li>Delivery Information</li>
            <li>Return & Refund Policy</li>
            <li>Payment Methods</li>
            <li>Track your Order</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Follow Us</h4>
          <ul>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>Facebook</li>
            <li>YouTube</li>
          </ul>
        </div>
      </footer>
      <div className="text-center text-xs text-gray-500 py-2">Copyright 2023 © QuickBlog All Right Reserved.</div>
    </div>
  );
}