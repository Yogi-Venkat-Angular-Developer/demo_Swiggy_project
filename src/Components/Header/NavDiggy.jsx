import React from 'react'
import { NavLink } from 'react-router-dom'

export const NavDiggy = () => {
    return (
        <>
            <header className='sticky top-0 z-50 bg-white border-b border-gray-200 p-4 shadow-sm'>
                <nav className='max-w-7xl mx-auto flex justify-between items-center'>
                    <div className='text-2xl font-bold text-blue-600 bg-amber-100 text-center p-1 rounded-2xl'>
                        Logo
                    </div>
                    <ul className='sm:flex sm:justify-between md:flex gap-6 text-gray-600 font-medium'>
                        <li className='hover:text-blue-600 hover:border-b-amber-400'><NavLink to='/home'> Home </NavLink></li>
                        <li><NavLink to='/foodItems'>Food-Items</NavLink></li>
                        <li><NavLink to='/about'>About</NavLink></li>
                        <li><NavLink to='/contact'> Contact </NavLink></li>
                        <button className='hidden p-2 border rounded hover:bg-gray-100'> Login </button>
                    </ul>
                </nav>
            </header>
        </>

    )
}
