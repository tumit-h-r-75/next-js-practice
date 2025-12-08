import React from "react";
import getAllPosts from "../../../lib/getAllPosts";
import Link from "next/link";

export default async function Page() {
  const posts = await getAllPosts();

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <h1 className="text-3xl font-bold mb-8 text-indigo-400 text-center">
        All Posts
      </h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link key={post.id} href={`/posts/${post.id}`}>
            <div className="bg-white text-black hover:text-white min-h-10  rounded-lg p-5 shadow-md hover:bg-gray-700 hover:scale-105 transition-transform cursor-pointer">
              <h2 className="text-xl  font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-400 text-sm">Post ID: {post.id}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
