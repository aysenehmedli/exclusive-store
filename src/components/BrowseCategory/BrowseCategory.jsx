import React from 'react'
import { HiArrowRight, HiOutlineArrowRight, HiOutlineDevicePhoneMobile } from 'react-icons/hi2'
import { PiDesktopLight, PiHeadphonesLight } from 'react-icons/pi'
import { IoCameraOutline, IoWatchOutline } from 'react-icons/io5'
import { VscGame } from 'react-icons/vsc'
import { FaArrowRight } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import { ImArrowLeft2, ImArrowRight2 } from 'react-icons/im'

const BrowseCategory = () => {

  return (
    <div className='w-full h-[313px] flex flex-col justify-center mb-9'>
      <div className='flex gap-5 items-center'>
        <div className='w-[2%] h-[40px] bg-red-700 rounded-[6px] mb-2' ></div>
        <h3 className='text-red-700 text-[20px] font-medium'> Categories</h3>
      </div>
      <div className='flex flex-row justify-between'>
        <h1 className='font-bold text-[40px] mb-3'>Browse By Category</h1>
        <div className='flex gap-3 '>
          <div className='bg-[#F5F5F5] w-[46px] h-[46px] rounded-[50%] flex justify-center items-center cursor-pointer'>
            <ImArrowLeft2 className='text-[17px]' />
          </div>
          <div className='bg-[#F5F5F5] w-[46px] h-[46px] rounded-[50%] flex justify-center items-center cursor-pointer'>
            <ImArrowRight2 className='text-[17px]' />
          </div>
        </div>
      </div>

      <div className='w-full h-[145px] flex gap-[3%] mt-7'>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <HiOutlineDevicePhoneMobile className='text-[50px]' /> <p>Phones</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <PiDesktopLight className='text-[52px]' />  <p>Computer</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <IoWatchOutline className='text-[48px]' />   <p>Smartwatch</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <IoCameraOutline className='text-[50px]' /> <p>Camera</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <PiHeadphonesLight className='text-[50px]' /> <p>Headphone</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <VscGame className='text-[50px]' /> <p>Gamepad</p></div>
      </div>
    </div >
  )
}

export default BrowseCategory