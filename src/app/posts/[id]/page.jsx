import React from 'react'
import getPost from '../../../../lib/getPost';

export async function generateMetadata({ params }) {
    const { id } = await params;
    const post = await getPost(id)

    return {
        title: post.title,
        description: post.body,
    }
}

export default async function PostPage({ params }) {
    const { id } = await params;
    const post = await getPost(id)




    return (
        <div className="max-w-3xl mx-auto px-5 py-12">

            <div className="bg-white text-white rounded-xl shadow-lg p-8 md:p-12 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl">

                <p className="text-black text-sm mb-2">Post ID: {post.id}</p>

                <h1 className="text-2xl md:text-4xl font-bold mb-6 text-black">
                    {post.title}
                </h1>

                <hr className="border-gray-200 mb-6" />

                <p className="text-gray-600 text-base md:text-lg leading-relaxed whitespace-pre-line">
                    {post.body}
                </p>
            </div>
        </div>
    )
}

