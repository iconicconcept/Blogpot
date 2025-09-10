import Head from 'next/head';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export default function AddBlog() {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Startup');
  const [publishNow, setPublishNow] = useState(false);
  const [thumbnail, setThumbnail] = useState(null as File | null);

  const handleGenerateAI = () => {
    // Placeholder for AI generation
    // In real app, call xAI API: refer to https://x.ai/api for integration
    setDescription('<p>Generated content using AI...</p>');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission, e.g., save to storage or backend
    console.log({ title, subtitle, description, category, publishNow, thumbnail });
  };

  return (
    <div className="flex min-h-screen bg-lightBg">
      <Head>
        <title>Add Blog - QuickBlog</title>
      </Head>
      <aside className="w-64 bg-white p-4 shadow">
        <h1 className="text-primary font-bold text-2xl">QuickBlog</h1>
        <nav className="mt-8">
          <a href="/admin/dashboard" className="block py-2 text-gray-600">Dashboard</a>
          <a href="/admin/add-blog" className="block py-2 text-primary">Add Blogs</a>
          <a href="/admin/blogs-list" className="block py-2 text-gray-600">Blogs List</a>
          <a href="/admin/comments" className="block py-2 text-gray-600">Comments</a>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Add Blogs</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-full">Logout</button>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 bg-white p-6 rounded shadow">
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
              {/* Add more categories */}
            </select>
          </label>
          <label className="block mb-4">
            <input type="checkbox" checked={publishNow} onChange={(e) => setPublishNow(e.target.checked)} /> Publish Now
          </label>
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded">Add Blog</button>
        </form>
      </main>
    </div>
  );
}