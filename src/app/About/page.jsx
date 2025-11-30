"use client"
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import React from 'react'

export default function Aboutpage() {
    const router = useRouter()
    const isLoggedIn = true;
    const handelNavigation = ()=> {
        if(isLoggedIn){
            router.push("/About/address")
        }
        else{
            router.push("/")
        }
    }
  return (
    <div>
      <p className='font-bold text-3xl'>About Page</p>
     <p> <Link href="/About/address"> address page link</Link></p>
      <button type='button' onClick={handelNavigation}>Address page</button>
    </div>
  )
}
