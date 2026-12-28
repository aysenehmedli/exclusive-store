import { useEffect, useState } from 'react';
import { BsArrowRepeat } from 'react-icons/bs';
import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa'
import { FiMinus, FiPlus } from 'react-icons/fi'
import { IoMdHeart, IoMdHeartEmpty } from 'react-icons/io'
import { TbTruckDelivery } from "react-icons/tb";
import { useParams } from 'react-router-dom';
import SimilarProducts from '../SimilarProducts/SimilarProducts';

const ProductDetail = () => {

  const [count, setCount] = useState(1)
  const [favourite, setFavourite] = useState(false)
  const [api, setApi] = useState([])


  useEffect(() => {
    async function Api() {
      try {
        let res = await fetch("/public/Data/db.json")
        let data = await res.json()
        setApi(data.products)


      } catch (error) {
        console.log(error);

      }
    }
    Api()
  }, [])

  const { id } = useParams()
  useEffect(() => {
    window.scrollTo(0, 0)
    setCount(1)
    setFavourite(false)
  }, [id])


  if (api.length < 1) {
    return ("Loading")
  }
  let detail = api.find((x) => x.id == id)





  return (
    <>
      <section className="w-full h-auto">
        <div className="my-[7%]">
          <p className="font-[Poppins] text-[14px] font-normal"><span className="opacity-50">Account / {detail.category} /</span>{detail.title}</p>
        </div>

        <div className="h-[103vh] flex gap-15">
          <div className="flex gap-5 w-[60%]">
            <div className="flex flex-col gap-3">
              <img className="w-42.5 h-36.75 object-contain" src={detail.images[1]} alt="" />
              <img className="w-42.5 h-36.75 object-contain" src={detail.images[2]} alt="" />
              <img className="w-42.5 h-36.75 object-contain" src={detail.images[3]} alt="" />
              <img className="w-42.5 h-36.75 object-contain" src={detail.images[4]} alt="" />
            </div>
            <img className="object-contain w-125 h-155" src={detail.images[0]} alt="" />
          </div>
          <div className="w-[40%] flex flex-col gap-5">
            <div>
              <h1 className="font-[Inter] font-semibold text-[24px] tracking-[3%]">{detail.title}</h1>
            </div>
            <div className="flex gap-5">
              <div className="flex gap-1 text-[#FFAD33] text-[20px]">
                {[1, 2, 3, 4, 5].map((star) => {
                  if (detail.rating >= star) {
                    return <FaStar />;
                  }
                  else if (detail.rating >= star - 0.5) {
                    return <FaStarHalfAlt />;
                  }
                  else {
                    return <FaRegStar className="text-gray-300" />;
                  }
                })}
              </div>
              <div>
                <span className="font-[Poppins] font-normal text-[14px] opacity-50">({detail.reviews} Reviews)</span>
              </div>
              <div className="px-5 border-s opacity-60">
                <span className="text-[#00FF66] font-[Poppins] font-normal text-[14px]">In Stock</span>
              </div>
            </div>
            <div>
              <span className="font-[Inter] font-normal text-[24px] tracking-[3%]">${detail.price}</span>
            </div>
            <div>
              <span className="font-[Poppins] font-normal text-[14px] text-justify">{detail.description}</span>
            </div>
            <div className="w-full h-px border opacity-50"></div>
            <div className="flex items-center gap-7">
              <p className="font-[Inter] font-normal text-[20px] tracking-[3%] ">Colours: </p>
              <div className="flex gap-2">
                {detail.colors.length == 0 ? <span className='font-[Inter] text-[18px] text-[#DB4444]'>Single color</span> : detail.colors.map((x, i) => {
                  return <input defaultChecked={i == 0} type="radio" name="color" className="w-5 h-5 rounded-full appearance-none cursor-pointer border border-black/20 checked:ring-2 checked:ring-black checked:ring-offset-2" style={{ backgroundColor: x }} />
                })}
              </div>
            </div>
            <div className='flex gap-5'>
              <span className='font-[Inter] font-normal text-[20px] tracking-[3%]'>Size:</span>
              <div className='flex gap-3'>
                <label className='w-8 h-8 border border-black/50 rounded-sm flex justify-center items-center has-checked:bg-[#DB4444] has-checked:border-[#DB4444] has-checked:text-[#FAFAFA] cursor-pointer'>
                  <input defaultChecked type="radio" name='size' className='sr-only ' />
                  <span className='font-[Poppins] text-[14px] font-medium'>XS</span>
                </label>
                <label className='w-8 h-8 border border-black/50 rounded-sm flex justify-center items-center has-checked:bg-[#DB4444] has-checked:border-[#DB4444] has-checked:text-[#FAFAFA] cursor-pointer'>
                  <input type="radio" name='size' className='sr-only ' />
                  <span className='font-[Poppins] text-[14px] font-medium'>S</span>
                </label>
                <label className='w-8 h-8 border border-black/50 rounded-sm flex justify-center items-center has-checked:bg-[#DB4444] has-checked:border-[#DB4444] has-checked:text-[#FAFAFA] cursor-pointer' >
                  <input type="radio" name='size' className='sr-only ' />
                  <span className='font-[Poppins] text-[14px] font-medium'>M</span>
                </label>
                <label className='w-8 h-8 border border-black/50 rounded-sm flex justify-center items-center has-checked:bg-[#DB4444] has-checked:border-[#DB4444] has-checked:text-[#FAFAFA] cursor-pointer'>
                  <input type="radio" name='size' className='sr-only ' />
                  <span className='font-[Poppins] text-[14px] font-medium'>L</span>
                </label>
                <label className='w-8 h-8 border border-black/50 rounded-sm flex justify-center items-center has-checked:bg-[#DB4444] has-checked:border-[#DB4444] has-checked:text-[#FAFAFA] cursor-pointer'>
                  <input type="radio" name='size' className='sr-only ' />
                  <span className='font-[Poppins] text-[14px] font-medium'>XL</span>
                </label>
              </div>
            </div>
            <div className='flex gap-4'>
              <div className='flex'>
                <button onClick={() => setCount(count - 1)} disabled={count <= 1} className='flex items-center justify-center w-10 border rounded-l-sm h-11 border-black/50 text-[30px] cursor-pointer hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white'><FiMinus /></button>
                <span className='font-[Poppins] font-medium text-[20px] flex items-center justify-center w-20  border-y h-11 border-black/50'>{count}</span>
                <button onClick={() => setCount(count + 1)} className='flex items-center justify-center w-10 border rounded-r-sm h-11 border-black/50 text-[30px] cursor-pointer hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white'><FiPlus /></button>
              </div>
              <div>
                <button className='w-41.25 h-11 rounded-sm border-none bg-[#DB4444] font-[Poppins] font-medium text-[16px] text-[#FAFAFA] cursor-pointer'>Buy Now</button>
              </div>
              <div onClick={() => setFavourite(!favourite)} className='flex items-center justify-center border rounded-sm cursor-pointer w-11 h-11 border-black/50'>
                {favourite ? <IoMdHeart className='text-[24px] text-[#DB4444]' /> : <IoMdHeartEmpty className='text-[24px]' />}
              </div>
            </div>
            <div>
              <div className='flex h-22.5 w-100 border items-center gap-5 border-black/50 rounded-t-sm'>
                <TbTruckDelivery className="text-[40px] ml-5" />
                <div className='flex flex-col gap-2'>
                  <span className="font-medium font-[Poppins] text-[16px]">Free Delivery</span>
                  <p className='font-medium font-[Poppins] text-[12px] underline'>Enter your postal code for Delivery Availability</p>
                </div>
              </div>
              <div className='flex h-22.5 w-100 border border-t-0 items-center gap-5 border-black/50 rounded-b-sm'>
                <BsArrowRepeat className="text-[40px] ml-5" />
                <div className='flex flex-col gap-2'>
                  <span className="font-medium font-[Poppins] text-[16px]">Return Delivery</span>
                  <p className='font-medium font-[Poppins] text-[12px]'>Free 30 Days Delivery Returns. <span className='underline'>Details</span></p>
                </div>
              </div>
            </div>
          </div>


        </div>

      </section>
      <SimilarProducts detail={detail} />
    </>
  )
}

export default ProductDetail