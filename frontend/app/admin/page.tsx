import Head from 'next/head';

const mockStats = {
  blogs: 14,
  comments: 12,
  drafts: 5,
};

const mockLatestBlogs = [
  { id: 1, title: 'AI Tools That Can Instantly Boost Your Productivity in 2025', date: '24th July 2024', status: 'Published' },
  // Add more
];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-lightBg">
      <Head>
        <title>Admin Dashboard - QuickBlog</title>
      </Head>
      <aside className="w-64 bg-white p-4 shadow">
        <h1 className="text-primary font-bold text-2xl">QuickBlog</h1>
        <nav className="mt-8">
          <a href="/admin/dashboard" className="block py-2 text-primary">Dashboard</a>
          <a href="/admin/add-blog" className="block py-2 text-gray-600">Add Blogs</a>
          <a href="/admin/blogs-list" className="block py-2 text-gray-600">Blogs List</a>
          <a href="/admin/comments" className="block py-2 text-gray-600">Comments</a>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Dashboard</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-full">Logout</button>
        </div>
        <div className="mt-8 flex space-x-4">
          <div className="bg-white p-4 rounded shadow flex-1 text-center">
            <span className="text-primary text-3xl">{mockStats.blogs}</span>
            <p>Blogs</p>
          </div>
          <div className="bg-white p-4 rounded shadow flex-1 text-center">
            <span className="text-primary text-3xl">{mockStats.comments}</span>
            <p>Comments</p>
          </div>
          <div className="bg-white p-4 rounded shadow flex-1 text-center">
            <span className="text-primary text-3xl">{mockStats.drafts}</span>
            <p>Drafts</p>
          </div>
        </div>
        <div className="mt-8 bg-white p-4 rounded shadow">
          <h3 className="font-bold">Latest Blogs</h3>
          <table className="w-full mt-4">
            <thead>
              <tr className="text-left">
                <th>#</th>
                <th>Blog Title</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockLatestBlogs.map((blog, index) => (
                <tr key={blog.id}>
                  <td>{index + 1}</td>
                  <td>{blog.title}</td>
                  <td>{blog.date}</td>
                  <td className="text-green-500">{blog.status}</td>
                  <td>
                    <button className="text-gray-600">Unpublish</button>
                    <button className="text-red-500 ml-2">×</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}