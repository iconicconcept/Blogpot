"use client"

import { cn } from "../lib/utils";
import Link from "next/link";
import Image from "next/image";
import { Author, Startup } from "@/sanity/types";
import { Skeleton } from "../components/ui/skeleton";

export type BlogTypeCard = Omit<Startup, "author"> & { author?: Author };

const navigateBlog = {

}

const BlogCard = ({ blog }: { blog: BlogTypeCard }) => {
  return (
    <div className="flex w-full relative flex-col overflow-hidden rounded-lg border border-gray-700 shadow-lg" onClick={navigateBlog}>
      <div className="relative mx-3 mt-3 flex h-40 overflow-hidden rounded-xl">
        <Image
          className="object-cover w-full bg-green-200"
          src={blog.image}
          alt={blog.title}
          width={400}
          height={240}
        />
      </div>

      <div className="mt-2 px-5 pb-5">
        <h5 className="text-xl font-semibold tracking-tight text-white">
          {blog.title}
        </h5>
        <div className="mb-5 flex flex-col items-start justify-between">
          <p>
            <span className="text-[15px] rounded-xl bg-gray-200 p-1 px-3 font-medium text-gray-600">
              {blog.category}
            </span>
          </p>
          <h1>
            <span className="text-[18px] font-bold text-gray-900">
              {blog.header}
            </span>
          </h1>
          <p>
            <span className="text-[15px] font-normal text-gray-300">
              {blog.paragraph}
            </span>
          </p>
        </div>
        <button className="flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-300">
          <Link href={`/startup/${blog._id}`}>Details</Link>
        </button>
      </div>
    </div>
  );
};

export const StartupCardSkeleton = () => (
  <>
    {[0, 1, 2, 3, 4].map((index: number) => (
      <li key={cn("skeleton", index)}>
        <Skeleton className="startup-card_skeleton" />
      </li>
    ))}
  </>
);

export default BlogCard;
