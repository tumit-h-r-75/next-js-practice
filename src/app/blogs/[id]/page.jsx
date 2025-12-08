import { notFound } from "next/navigation";
import React from "react";

export default async   function SingleBlogPage({ params }) {  
  const { id } = await params;
  const blogs = ["1", "2", "3", "4","5"];                          

  
  if (!blogs.includes(id)) {
    notFound();
  }

  return (
    <div>
      <p>The blog id is {id}</p>
    </div>
  );
}
