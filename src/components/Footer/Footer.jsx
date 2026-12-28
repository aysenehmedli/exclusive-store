import React from 'react'
import Qr from '../../assets/images/Footer/Qrcode 1.png'
import GP from '../../assets/images/Footer/google-play.png'
import APS from '../../assets/images/Footer/AppStore.png'
import sent from '../../assets/images/Footer/Vector (4).png'
import FV from '../../assets/images/Footer/fV.png'
import Tw from '../../assets/images/Footer/Vector (6).png'
import IG from '../../assets/images/Footer/Group (2).png'
import IN from '../../assets/images/Footer/Vector (7).png'
import Curukcu from '../../assets/images/Footer/Group (3).png'
import { BiSend } from "react-icons/bi";


const Footer = () => {
  return (
    <>
      <div className='w-full bg-black h-110 flex flex-col justify-between px-[8%] pt-[4%] pb-[2%] items-center'>

        <div className='w-292.5 h-59 flex gap-21.75 b'>

          <div className='w-54.25 h-47 text-white flex flex-col gap-3 '>
            <h1 className='font-bold text-[24px]'>Exclusive</h1>
            <h1 className='font-semibold text-[20px]'>Subscribe</h1>
            <h1 className='text-[16px]'>Get 10% off your first order</h1>
            <div className='w-54.25 h-12 flex justify-around items-center border  rounded-sm'>
              <input className='w-32.5 h-7 text-[16px] rounded-4px flex justify-around' type="email" placeholder='Enter your email  ' />
              <img src={sent} alt="" />
            </div>

          </div>


          <div className='w-43.75 h-45 text-white flex flex-col gap-3'>
            <h1 className='font-medium text-[20px]'>Support</h1>
            <h1 className=' text-[16px]'>111 Bijoy sarani, Dhaka,  DH 1515, Bangladesh.</h1>
            <h1 className=' text-[16px]'>exclusive@gmail.com</h1>
            <h1 className=' text-[16px]'>+88015-88888-9999</h1>
          </div>


          <div className='w-30.75 h-59 text-white  flex flex-col gap-3'>

            <h1 className='text-[20px] font-medium'>Account</h1>
            <h1 className='text-[16px] font-normal'>My Account</h1>
            <h1 className='text-[16px] font-normal'>Login / Register</h1>
            <h1 className='text-[16px] font-normal'>Cart</h1>
            <h1 className='text-[16px] font-normal'>Wishlist</h1>
            <h1 className='text-[16px] font-normal'>Shop</h1>

          </div>

          <div className='w-27.25 h-49   text-white flex flex-col gap-3'>

            <h1 className='font-medium text-[20px]'>Quick Link</h1>
            <h1 className='font-normal text-[16px]'> Privacy Policy</h1>
            <h1 className='font-normal text-[16px]'> Terms Of Use </h1>
            <h1 className='font-normal text-[16px]'> FAQ </h1>
            <h1 className='font-normal text-[16px]'> Contact </h1>

          </div>

          <div className='w-49.5 h-52.5  text-white flex flex-col gap-3'>

            <div className=' flex flex-col gap-4'>
              <h1>Download App</h1>
              <h1 className='text-[12px] font-medium text-[#FAFAFA] opacity-70'>Save $3 with App New User Only</h1>
            </div>

            <div className='w-49.5 h-21 flex  gap-2'>
              <img src={Qr} alt="" />

              <div className='w-27.5 h-21 flex flex-col gap-2'>
                <img src={GP} alt="" />
                <img src={APS} alt="" />
              </div>
            </div>

            <div className='flex justify-center mt-3'>
              <div className='w-42 h-6  flex justify-between'>
                <img src={FV} alt="" />
                <img src={Tw} alt="" />
                <img src={IG} alt="" />
                <img src={IN} alt="" />

              </div>

            </div>

          </div>


        </div>



        <div className='w-full h-[40px] bg-black border-t border-white/9 flex justify-center items-center gap-2'>
          <img src={Curukcu} alt="" className='opacity-25' />
          <h1 className='text-[#F9F9F933] '>Copyright Rimel 2022. All right reserved</h1>
        </div>


      </div>

    </>
  )
}

export default Footer