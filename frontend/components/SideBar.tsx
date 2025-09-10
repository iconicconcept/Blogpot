import Link from 'next/link';

interface SidebarProps {
  active: string;
  isAdmin?: boolean;
}

export default function Sidebar({ active, isAdmin = false }: SidebarProps) {
  return (
    <aside className="w-64 bg-white p-4 shadow">
      <h1 className="text-primary font-bold text-2xl">QuickBlog</h1>
      <nav className="mt-8">
        {isAdmin ? (
          <>
            <Link href="/admin/dashboard" className={`block py-2 ${active === 'dashboard' ? 'text-primary' : 'text-gray-600'}`}>Dashboard</Link>
            <Link href="/admin/add-blog" className={`block py-2 ${active === 'add-blog' ? 'text-primary' : 'text-gray-600'}`}>Add Blogs</Link>
            <Link href="/admin/blogs-list" className={`block py-2 ${active === 'blogs-list' ? 'text-primary' : 'text-gray-600'}`}>Blogs List</Link>
            <Link href="/admin/comments" className={`block py-2 ${active === 'comments' ? 'text-primary' : 'text-gray-600'}`}>Comments</Link>
          </>
        ) : (
          <Link href="/user/dashboard" className={`block py-2 ${active === 'dashboard' ? 'text-primary' : 'text-gray-600'}`}>Create Blog</Link>
        )}
      </nav>
    </aside>
  );
}