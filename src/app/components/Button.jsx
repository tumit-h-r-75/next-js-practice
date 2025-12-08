"use client"

import React from 'react'

export default function   Button() {
  return (
    <div>
       <button className='mt-10 bg-green-600 px-4 py-1' onClick={()=> console.log("i am clicked here")}> Click here</button>
    </div>
  )
}
