import React from 'react'
import phone from '../../assets/sekil/phone.png'
import computer from '../../assets/sekil/computer.png'
import smartwotch from '../../assets/sekil/smartwotch.png'
import cameraa from '../../assets/sekil/cameraa.png'
import headphone from '../../assets/sekil/headphone.png'
import gamepad from '../../assets/sekil/gamepad.png'
import sol from '../../assets/sekil/sol.png'
import sag from '../../assets/sekil/sag.png'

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
        <img src={sol} alt="" className='w-[50px] h-[50px]'/>
        <img src={sag} alt="" className='w-[50px] h-[50px]' />

      </div>
      </div>

      <div className='w-full h-[145px] flex gap-[3%] mt-7'>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={phone} alt="" />  <p>Phones</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={computer} alt="" />  <p>Computer</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={smartwotch} alt="" />  <p>Smartwotch</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={cameraa} alt="" />  <p>Camera</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={headphone} alt="" />  <p>Headphone</p></div>
        <div className='w-[15%] h-[150px] border-2 border-gray-300 rounded-[8px] flex justify-center flex-col items-center gap-3 hover:bg-red-700 transition-[1s] cursor-pointer hover:text-white' > <img src={gamepad} alt="" />  <p>Gamepad</p></div>
      </div>
    </div >
  )
}

export default BrowseCategory