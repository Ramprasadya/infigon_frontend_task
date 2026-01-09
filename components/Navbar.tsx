import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='p-4 bg-black text-white w-full fixed top-0 z-10 '>
        <Link href="/">INFIGON</Link>
    </div>
  )
}

export default Navbar