import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Logo from '@/app/assets/logo.png'

const Navbar = () => {
    return (
        <div className='fixed z-40 w-full top-8'>
            <div className='w-10/12 h-20 p-4 m-auto rounded-full bg-white/60 backdrop-blur-md shadow-2xl flex items-center justify-between'>
                <div className='w-2/12'>
                    <Image src={Logo} className='w-7/12' alt='logo' placeholder='blur'/>
                </div>
                <nav className='w-6/12'>
                    <ul className='flex w-full items-center gap-8 justify-between'>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/">Home</Link>
                        </li>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/about">About</Link>
                        </li>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/services">Services</Link>
                        </li>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/testimonial">Testimonial</Link>
                        </li>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/teams">Teams</Link>
                        </li>
                        <li className='hover:text-blue-700 text-lg cursor-pointer'>
                            <Link href="/course">Course</Link>
                        </li>
                    </ul>
                </nav>
                <button className='bg-blue-700 rounded-full text-lg font-semibold border-2 border-blue-700 hover:bg-white hover:text-blue-700 cursor-pointer text-white h-12 w-2/12'>
                    Contact us
                </button>
            </div>
        </div>
    )
}

export default Navbar