import React from 'react'
import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
const FlashSales = () => {

  const [oclock,setOclock]=useState(3*86400+23*3600+19*60+56)
    useEffect(()=>{
        const timer = setInterval(()=>{
            setOclock(prev=>{
                if (prev>0) {
                return (prev-1)
            }
            return 0
            })
        },1000)
        return ()=> clearInterval(timer)
    },[])

const days = Math.floor(oclock / 86400)
const hours = Math.floor((oclock % 86400) / 3600)
const minutes = Math.floor((oclock % 3600) / 60)
const seconds = oclock % 60

  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("../../../../public/Data/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  let flashSaleProducts = products.filter((item) => item.section == "flashSales");
  return (
    
    <section className="py-10 px-0">
      <div className='w-[100%] h-[100vh] flex gap-[15px] items-center justify-center'>
         <div className='w-[200px] h-[50px] flex flex-col '>
         <div className='w-[200px] h-[50px] text-[12px] font-bold flex ml-[220px]  gap-[40px]'>
           <h5>Days</h5>
           <h5>Hours</h5>
           <h5>Minutes</h5>
           <h5>Seconds</h5>
            </div>
            <div className='w-[800px] h-[50px] flex  gap-[70px]'>
             <h1 className=' text-[30px] font-bold'>Flash Sales</h1>
             <div className='w-[240px] h-[50px] flex  gap-[15px]' >
             <h1 className='text-[30px] font-bold'>{days}</h1>
             <h1 className='text-[30px] text-[red] font-bold'>:</h1>
             <h1 className='text-[30px] font-bold'>{hours}</h1>
             <h1 className='text-[30px] text-[red] font-bold'>:</h1>
             <h1 className='text-[30px] font-bold'>{minutes}</h1>
             <h1 className='text-[30px] text-[red] font-bold'>:</h1>
             <h1 className='text-[30px] font-bold ml-[10px]'>{seconds}</h1>
           </div>
            </div>
          
        </div> 
    </div>
      <div className="flex gap-6 flex-wrap items-center justify-center">
        {products.map((item) => (
          <Card item={item} />
        ))}
      </div>
    </section>
  );
}

export default FlashSales