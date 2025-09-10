"use client";

import Head from 'next/head';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

// Similar to admin add-blog, but for users to submit blogs for approval

export default function UserDashboard() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Startup');
  const [thumbnail, setThumbnail] = useState(null as File | null);

  const handleGenerateAI = () => {
    // Placeholder for AI
    setDescription('<p>User generated content using AI...</p>');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Submit to admin for review
    console.log('Submitted for approval:', { title, subtitle, description, category, thumbnail });
  };

  return (
    <div className="flex min-h-screen bg-lightBg">
      <Head>
        <title>User Dashboard - QuickBlog</title>
      </Head>
      <aside className="w-64 bg-white p-4 shadow">
        <h1 className="text-primary font-bold text-2xl">QuickBlog</h1>
        <nav className="mt-8">
          <a href="/user/dashboard" className="block py-2 text-primary">Create Blog</a>
          {/* Add more user nav if needed */}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Create Blog</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-full">Logout</button>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 bg-white p-6 rounded shadow">
          {/* Similar form as add-blog */}
          <label className="block mb-4">
            Upload Thumbnail
            <input type="file" onChange={(e) => setThumbnail(e.target.files?.[0] || null)} className="block mt-2" />
          </label>
          <label className="block mb-4">
            Blog Title
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border px-4 py-2 mt-2 rounded" placeholder="Type here" />
          </label>
          <label className="block mb-4">
            Sub title
            <input type="text" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="w-full border px-4 py-2 mt-2 rounded" placeholder="Type here" />
          </label>
          <label className="block mb-4">
            Blog Description
            <ReactQuill value={description} onChange={setDescription} />
          </label>
          <button type="button" onClick={handleGenerateAI} className="bg-gray-800 text-white px-4 py-2 rounded mb-4">Generate with AI</button>
          <label className="block mb-4">
            Blog Category
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border px-4 py-2 mt-2 rounded">
              <option>Startup</option>
            </select>
          </label>
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded">Submit for Review</button>
        </form>
      </main>
    </div>
  );
}