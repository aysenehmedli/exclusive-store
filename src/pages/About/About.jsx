import React from 'react'
import friend from "../../assets/About-photos/friend.png"
import { LuStore } from "react-icons/lu";
import { CiDollar } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { TbMoneybag } from "react-icons/tb";
import bird from "../../assets/About-photos/bird.png"
import Tom from "../../assets/About-photos/Tom.png"
import Emma from "../../assets/About-photos/Emma.png"
import Will from "../../assets/About-photos/Will.png"
import { Link } from 'react-router-dom';
import DeliveryFeatures from '../../components/DeliveryFeatures/DeliveryFeatures';
const About = () => {
  return (
    <section className='w-[100%] h-[300vh] flex flex-col gap-[60px]'>
        <p className='text-[#C1C1C1] ml-[140px] mt-[90px]'><Link to={'/'}>Home/</Link> <span className='text-[black]'>About</span></p>
      <div className=' w-[100%] h-[600px] flex gap-[10px] justify-center items-center'>
        <div className='w-[460px] h-[300px] flex flex-col gap-[20px] mr-[50px]  mt-[40px]'>
          <h1 className='text-[40px] font-medium'>Our Story</h1>
          <p className='w-[387px] h-[60px] text-[13px]'>Launced in 2015, Exclusive is South Asia’s
            premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions,
            Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. <br /> <br />Exclusive has more than 1 Million products
            to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
        </div>
        <img className='w-[600px] h-[500px] object-contain' src={friend} alt="girls" />
      </div>
      <div className='w-[100%] flex items-center justify-center'>
        <div className='w-[80%] flex justify-between items-center gap-[19px] ml-[20px] '>

        <div className='w-[240px] h-[210px] flex flex-col justify-center items-center gap-[10px] border border-black/30 rounded-[4px] group hover:bg-[#DB4444] hover:border-[#DB4444] hover:shadow-md'>
          <div className='w-[80px] h-[80px] rounded-[50%] bg-[#C1C1C1] flex justify-center items-center group-hover:bg-[#F2A1A1] transition-all duration-300 '>
            <div className='w-[60px] h-[60px] rounded-[50%] bg-[black] flex justify-center items-center group-hover:bg-white transition-all duration-300 '><LuStore className='w-[40px] h-[40px] text-[white] stroke-[1] group-hover:text-black transition-all duration-300 ' /></div>
          </div>
          <h1 className='text-[30px] font-bold group-hover:text-white transition-all duration-300 '>10.5k</h1>
          <p className='text-[15px] font-normal group-hover:text-white transition-all duration-300 '>Sallers active our site</p>
        </div>

        <div className='w-[240px] h-[210px] flex flex-col justify-center items-center gap-[10px] border border-black/30 rounded-[4px] group hover:bg-[#DB4444] group hover:border-[#DB4444] hover:shadow-md'>
          <div className='w-[80px] h-[80px] rounded-[50%] bg-[#C1C1C1] flex justify-center items-center group-hover:bg-[#F2A1A1] transition-all duration-300 '>
            <div className='w-[60px] h-[60px] rounded-[50%] bg-[black] flex justify-center items-center group-hover:bg-white transition-all duration-300 '><CiDollar className='w-[40px] h-[40px] text-[white] stroke-[1] group-hover:text-black transition-all duration-300 ' /></div>
          </div>
          <h1 className='text-[30px] font-bold group-hover:text-white transition-all duration-300 '>33k</h1>
          <p className='text-[15px] font-normal group-hover:text-white transition-all duration-300 '>Mopnthly Produduct Sale</p>
        </div>

        <div className='w-[240px] h-[210px] flex flex-col justify-center items-center gap-[10px] border border-black/30 rounded-[4px] group hover:bg-[#DB4444] hover:border-[#DB4444] hover:shadow-md '>
          <div className='w-[80px] h-[80px] rounded-[50%] bg-[#C1C1C1] flex justify-center items-center group-hover:bg-[#F2A1A1] transition-all duration-300 '>
            <div className='w-[60px] h-[60px] rounded-[50%] bg-[black] flex justify-center items-center group-hover:bg-white transition-all duration-300 '><HiOutlineShoppingBag className='w-[40px] h-[40px] text-[white] stroke-[1] group-hover:text-black transition-all duration-300 ' /></div>
          </div>
          <h1 className='text-[30px] font-bold group-hover:text-white transition-all duration-300 '>45.5k</h1>
          <p className='text-[15px] font-normal group-hover:text-white transition-all duration-300 '>Customer active in our site</p>
        </div>

        <div className='w-[240px] h-[210px] flex flex-col justify-center items-center gap-[10px] border border-black/30 rounded-[4px] group hover:bg-[#DB4444] hover:border-[#DB4444] hover:shadow-md'>
          <div className='w-[80px] h-[80px] rounded-[50%] bg-[#C1C1C1] flex justify-center items-center group-hover:bg-[#F2A1A1] transition-all duration-300 '>
            <div className='w-[60px] h-[60px] rounded-[50%] bg-[black] flex justify-center items-center group-hover:bg-white transition-all duration-300 '><TbMoneybag className='w-[40px] h-[40px] text-[white] stroke-[1] group-hover:text-black transition-all duration-300 ' /></div>
          </div>
          <h1 className='text-[30px] font-bold group-hover:text-white transition-all duration-300 '>25k</h1>
          <p className='text-[15px] font-normal group-hover:text-white transition-all duration-300 '>Anual gross sale in our site</p>
        </div>
      </div>
      </div>
      <div className='w-[100%] flex items-center justify-center mt-7'>
        <div className='flex justify-center items-center gap-[50px] ml-[20px]'>
        <div className='w-[340px] h-[500px] flex flex-col '>
          <img className='object-contain' src={Tom} alt="Workman" />
          <p className='text-[30px] font-bold'>Tom Cruise</p>
          <p>Founder Chairman</p>
          <img className='w-[100px] h-[40px] mr-[400px]' src={bird} alt="icon" />
        </div>

        <div className='w-[340px] h-[500px] flex flex-col'>
          <img className='object-contain' src={Emma} alt="Workman" />
          <h3 className='text-[30px] font-bold'>Emma Watson</h3>
          <p>Managing Director</p>
          <img className='w-[100px] h-[40px] mr-[400px]' src={bird} alt="icon" />
        </div>

        <div className='w-[340px] h-[500px] flex flex-col'>
          <img className='object-contain' src={Will} alt="Workman" />
          <h3 className='text-[30px] font-bold'>Will Smith</h3>
          <p>Product Designer</p>
          <img className='w-[100px] h-[40px] mr-[400px]' src={bird} alt="icon" />
        </div>

      </div>
      </div>
      
      <DeliveryFeatures/>
    </section>
  )
}

export default About