
import Button from '@/app/components/Button'
import Image from 'next/image'
import React from 'react'
import thamb from '../../../../public/images/thambnail.jpg'

export default function page() {
  return (
    <main className='flex flex-wrap gap-5'>
      <div className='w-3xl'>
        <Image placeholder='blur' src={thamb} alt='thambnail' className='rounded-2xl' ></Image>
      </div>
      <div className='w-full'>
         <p className='font-bold text-3xl'>about page address</p>
        <Button></Button>
      </div>
    </main>
  )
}
