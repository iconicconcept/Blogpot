"use client";
import React from "react";
import BlogCard from "../components/BlogCard";
import type { BlogTypeCard } from "@/components/BlogCard";

interface BlogAvailabilityProps {
  query: string;
  filteredPosts: BlogTypeCard[];
}

const BlogAvailability: React.FC<BlogAvailabilityProps> = ({ query, filteredPosts }) => (
  <section className="px-6 py-10 max-w-6xl mx-auto">
    <p className="text-[19px] md:text-2xl text-center font-semibold">
      {query ? `Search results for "${query}"` : "All Blogs"}
    </p>
    <ul className="mt-4 grid md:grid-cols-3 sm:grid-cols-2 gap-3">
      {filteredPosts.length > 0 ? (
        filteredPosts.map((post) => <BlogCard key={post._id} blog={post} />)
      ) : (
        <p className="no-results">No Blog found</p>
      )}
    </ul>
  </section>
);

export default BlogAvailability;