import Head from 'next/head';

const mockComments = [
  { blogTitle: 'AI Tools That Can Instantly Boost Your Productivity in 2025', name: 'Michael Scott', comment: 'This is my new comment', date: '24th July 2024' },
  // Add more
];

export default function Comments() {
  return (
    <div className="flex min-h-screen bg-lightBg">
      <Head>
        <title>Comments - QuickBlog</title>
      </Head>
      <aside className="w-64 bg-white p-4 shadow">
        <h1 className="text-primary font-bold text-2xl">QuickBlog</h1>
        <nav className="mt-8">
          <a href="/admin/dashboard" className="block py-2 text-gray-600">Dashboard</a>
          <a href="/admin/add-blog" className="block py-2 text-gray-600">Add Blogs</a>
          <a href="/admin/blogs-list" className="block py-2 text-gray-600">Blogs List</a>
          <a href="/admin/comments" className="block py-2 text-primary">Comments</a>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Comments</h2>
          <button className="bg-primary text-white px-4 py-2 rounded-full">Logout</button>
        </div>
        <div className="mt-8 bg-white p-4 rounded shadow">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th>Blog Title & Comment</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockComments.map((comment, index) => (
                <tr key={index}>
                  <td>
                    <p className="font-bold">{comment.blogTitle}</p>
                    <p>Name: {comment.name}</p>
                    <p>Comment: {comment.comment}</p>
                  </td>
                  <td>{comment.date}</td>
                  <td>
                    <button className="text-green-500">✔</button>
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