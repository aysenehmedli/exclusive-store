import React, { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'

const TopBar = () => {
  const [show, setShow] = useState(false)
  const [text, setText] = useState('English')

  return (
    <div className='bg-[#000] text-[#FAFAFA]  w-full h-[48px] flex items-center justify-center font-[Poppins]'>
      <div className='w-[84%] flex justify-between items-center'>
        <div></div>
        <p className='flex gap-2 font-normal text-[14px] leading-[21px]'> Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!<span className='font-semibold underline underline-offset-1 cursor-pointer'>ShopNow</span></p>
        <div className='relative'>
          <div onClick={() => setShow(!show)} className='flex items-center gap-2 cursor-pointer'>
            <p className='font-normal text-[14px] leading-[21px]'>{text}</p>
            <div className='text-[14px]'><FaChevronDown /></div>
          </div>
          <div className={`absolute right-0 top-[30px] bg-[#000] text-[#FAFAFA] text-[14px] px-4 py-2 flex-col gap-1 z-50 ${show?'flex':'hidden'}`}>
            <p onClick={()=>{ setText('English'); setShow(false)}} className='cursor-pointer'>English</p>
            <p onClick={() =>{ setText('AZE'); setShow(false)}} className='cursor-pointer'>AZE</p>
            <p onClick={()=> { setText('RUS'); setShow(false)}} className='cursor-pointer'>RUS</p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default TopBar