import React, { useState, useEffect } from 'react'
import MusicPromoBannerImgShadow from '../../assets/images/SpeakerShadow.png'
import MusicPromoBannerImg from '../../assets/images/Speaker.png'

const MusicPromoBanner = () => {
  const [oclock, setOclock] = useState(5 * 86400 + 23 * 3600 + 59 * 60 + 35)

  useEffect(() => {
    const timer = setInterval(() => {
      setOclock(prev => {
        if (prev > 0) {
          return prev - 1
        }
        return 0
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const days = Math.floor(oclock / 86400)
  const hours = Math.floor((oclock % 86400) / 3600)
  const minutes = Math.floor((oclock % 3600) / 60)
  const seconds = oclock % 60


  return (
    <section className='relative h-[550px] w-full overflow-hidden bg-black my-10'>

      <div className='relative w-full h-full'>


        <p className='absolute left-[82px] top-[70px] text-[19px] text-[#00FF66] font-bold'>
          Categories
        </p>

        <h2 className='absolute left-[82px] top-[130px] text-[51px] font-bold text-white'>
          Enhance Your <br /> Music Experience

        </h2>
        <div className='absolute left-[82px] top-[315px] flex flex-row items-center gap-[20px]'>
          <div className='w-[62px] h-[62px] bg-white text-black rounded-full flex flex-col justify-center items-center'>
            <span className='text-[20px] font-bold'>{String(days).padStart(2, '0')}</span>
            <span className='text-[14px] relative top-[-9px]'>Days</span>
          </div>


          <div className='w-[62px] h-[62px] text-[14px] bg-white text-black rounded-full flex flex-col justify-center items-center'>
            <span className='text-[20px] font-bold'>{String(hours).padStart(2, '0')}</span>
            <span className='text-[12px] relative top-[-8px]'>Hours</span>
          </div>


          <div className='w-[62px] h-[62px] text-[14px] bg-white text-black rounded-full flex flex-col justify-center items-center'>
            <span className='text-[20px] font-bold'>{String(minutes).padStart(2, '0')}</span>
            <span className='text-[12px] relative top-[-8px]'>Minutes</span>
          </div>


          <div className='w-[62px] h-[62px] text-[14px] bg-white text-black rounded-full flex flex-col justify-center items-center gap-[0px]'>
            <span className='text-[17px] font-bold'>{String(seconds).padStart(2, '0')}</span>
            <span className='text-[12px] relative top-[-5px]'>Seconds</span>
          </div>
          

        </div>
        <button className='absolute left-[82px] top-[423px] w-[171px] h-[56px] bg-[#00FF66] cursor-pointer text-white text-[16px]'>
          Buy Now!
        </button>

        <img src={MusicPromoBannerImgShadow} className='absolute z-0 w-[950px] h-[668px] left-[350px] top-[-50px] object-contain' alt="Salam müəllim necəsiz?" />
        <img src={MusicPromoBannerImg} className='absolute z-10 w-[600px] h-[456px] left-[596px] top-[37px] object-cover' alt="Salam müəllim necəsiz?" />

      </div>
    </section>
  )
}

export default MusicPromoBanner