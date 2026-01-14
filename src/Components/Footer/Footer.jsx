import React from 'react'

export const Footer = () => {
  return (
    <footer className='bg-gray-900 text-white p-8'>
      <div className='max-w-7xl mx-auto flex-col md:flex-row justify-between items-center gap-4'>
        <p className='text-gray-400 '> &copy; 2026 All rights </p>
        <div className='flex gap-6 text-sm font-medium'>  
          <a href="#" className='hover:text-blue-400'>Privacy Policy</a>
          <a href="#" className='hover:text-blue-400'>Terms of services</a>
        </div>
      </div>
    </footer>
  )
}
