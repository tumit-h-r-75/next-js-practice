import Link from 'next/link'
import React from 'react'

export default function BlogPage() {
    const blogs = [{
        id: 1,
        titel : " 1st blog titel",
        description: "1st blog description "
    },
    {
        id: 2,
        titel : " 2nd blog titel",
        description: "2nd blog description "
    },
    {
        id: 3,
        titel : " 3rd blog titel",
        description: "3rd blog description "
    },
    {
        id: 4,
        titel : " 4th blog titel",
        description: "4th blog description "
    },
    {
        id: 5,
        titel : " 5th blog titel",
        description: "5th blog description "
    }
]

  return (
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-5 py-10">
      {blogs.map((blog) => (
        <Link key={blog.id} href={`/blogs/${blog.id}`}>
          <div className="bg-white transition-colors rounded-lg p-6 shadow-lg cursor-pointer">
            <h2 className="text-xl font-bold mb-2 text-black">{blog.titel}</h2>
            <p className="text-gray-900  ">{blog.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
