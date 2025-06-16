import { Link } from 'react-router-dom'
import React from 'react'

const Footer = () => {
    return (
        <div className='flex items-center py-5 mt-auto font-medium gap-x-4 text-xs md:px-2'>
            <p className='text-gray-600 mr-auto'>2024 © Teamwill</p>
            <Link className='text-gray-600 hover:underline' to="">About Teamwill</Link>
            <Link className='text-gray-600 hidden md:flex hover:underline' to="">Terms and conditions</Link>
            <Link className='text-gray-600 hover:underline' to="">Contact us</Link>
        </div>
    )
}

export default Footer