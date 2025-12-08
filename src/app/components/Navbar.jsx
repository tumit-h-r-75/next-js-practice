import Link from 'next/link'
import React from 'react'

export default function Navbar() {
    return (
        <div>
            <nav>
                <ul className="max-w-7xl mx-auto px-5 flex justify-center gap-20">
                    <Link href="/">
                    <li>Home</li>
                    </Link>
                    <Link href="/Services">
                    <li>Services</li>
                    </Link>
                    <Link href="/About">
                    <li>About</li>
                    </Link>
                    <Link href="/About/address">
                    <li>address</li>
                    </Link>
                    <Link href="/blogs">
                    <li>Blogs</li>
                    </Link>
                    {/* <li><a href={'/'}>Home</a></li>
                    <li><a href={'/Services'}>Services</a></li>
                    <li><a href={'/About'}>About</a></li>
                    <li><a href={'/About/address'}>address</a></li> */}
                </ul>
            </nav>
        </div>
    )
}
