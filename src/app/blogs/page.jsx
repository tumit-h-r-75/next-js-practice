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
    <div>
      <p>Blogs </p>
      <ul>
        {blogs.map(blog=><li key={blog.id}>
          <Link href={`/blogs/${blog.id}`}>{blog.titel}</Link>
          </li>)}
      </ul>
    </div>
  )
}
