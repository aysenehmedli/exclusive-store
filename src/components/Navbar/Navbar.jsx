import React from 'react'
import { FiSearch, FiUser } from 'react-icons/fi'
import { IoHeartOutline } from 'react-icons/io5'
import { PiShoppingCartLight, } from 'react-icons/pi'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className='text-[#000]  w-full h-[80px] flex items-center justify-center font-[Poppins]'>
      <div className='w-[84%] flex justify-between items-end'>
        <div> <p className='font-bold text-[24px] tracking-[3%] mb-[-3px]'>Exclusive</p></div>
        <nav>
          <ul className='flex gap-[48px] text-[16px] font-normal leading-[24px]'>
            <li className='border-b-1 border-[#7d7d7dbe]'><Link to={'/'}>Home</Link></li>
            <li><Link to={'/'}>Contact</Link></li>
            <li><Link to={'/about'}>About</Link></li>
            <li><Link to={'/'}>Sign Up</Link></li>
          </ul>
        </nav>
        <div className='flex items-center '>
          <div className='flex bg-[#F5F5F5] items-center gap-2 w-[243px] h-[38px] rounded-[4px] justify-between mr-4 px-3'>
            <input type="text" placeholder='What are you looking for?' className='focus:outline-none placeholder:text-[#7A7A7A] text-[12px] w-full' />
            <div className='pr-2 text-black font-medium text-[20px] cursor-pointer'><FiSearch /></div>
          </div>
          <div className='flex gap-[15px] text-[22px]'>
            <IoHeartOutline className='cursor-pointer' />
            <PiShoppingCartLight className='cursor-pointer' />
            
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar