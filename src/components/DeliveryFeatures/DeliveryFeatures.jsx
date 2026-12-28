erimport React from 'react'
import DIMG1 from '../../assets/images/Delivery/Services.png'
import DIMG2 from '../../assets/images/Delivery/Services (1).png'
import DIMG3 from '../../assets/images/Delivery/Services (2).png'

const DeliveryFeatures = () => {
  return (
    <>
      <div className='w-full h-110  flex justify-center items-center'>
        <div className='w-[74%] h-[36.5%] b flex justify-between'>
          <div className='w-[29%] h-full flex items-center  flex-col gap-5 '>
            <img className=' w-[30%]' src={DIMG1} alt="" />
            <div className='w-full h-[42%] bg-white flex justify-center flex-col items-center gap-2 font-[Poppins]'>
              <h1 className='font-semibold text-[20px]'>FREE AND FAST DELIVERY</h1>
              <h1 className='text-[14px]'>Free delivery for all orders over $140</h1>
            </div>
          </div>
          <div className='w-[29%] h-full flex items-center flex-col gap-5 '>
            <img className='w-[30%]' src={DIMG2} alt="" />
            <div className='h-[42%] w-full flex items-center flex-col gap-2 font-[Poppins]'>
              <h1 className='font-semibold text-[20px]'>24/7 CUSTOMER SERVICE</h1>
              <h1 className='text-[14px]   '> Friendly 24/7 customer support</h1>
            </div>
          </div>
          <div className='w-[29%] h-full  flex items-center flex-col gap-5 '>
            <img className='w-[30%]' src={DIMG3} alt="" />
            <div className='h-[42%] w-full bg-white flex items-center flex-col gap-2 font-[Poppins]'>
              <h1 className='font-semibold text-[20px]'>MONEY BACK GUARANTEE</h1>
              <h2 className='text-[14px]'>We reurn money within 30 days</h2>
            </div>
          </div>
        </div>
      </div>


    </>
  )
}

export default DeliveryFeatures