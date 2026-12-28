import React from 'react'
import { FaAngleRight } from 'react-icons/fa'

const CategorySidebar = () => {
  return (
    <div className='border-r-[0.5px] border-solid border-[#000000] h-full mb-20  font-[Poppins] font-normal text-[16px] pt-2'>
      <nav className='p-4 pl-0'>
        <ul >
          <li className='flex justify-between items-center w-50 h-12 cursor-pointer'><span>Woman’s Fashion</span> <FaAngleRight /> </li>
          <li className='flex justify-between items-center w-50 h-12 cursor-pointer'><span>Men’s Fashion</span> <FaAngleRight /></li>
          <li className=' w-45 h-12 cursor-pointer'>Electronics</li>
          <li className=' w-45 h-12 cursor-pointer'>Home & Lifestyle</li>
          <li className=' w-45 h-12 cursor-pointer'>Medicine</li>
          <li className=' w-45 h-12 cursor-pointer'>Sports & Outdoor</li>
          <li className=' w-45 h-12 cursor-pointer'>Baby’s & Toys</li>
          <li className=' w-45 h-12 cursor-pointer'>Groceries & Pets</li>
          <li className=' w-45 h-12 cursor-pointer'>Health & Beauty</li>
         
        </ul>
      </nav>
    </div>
  )
}

export default CategorySidebar