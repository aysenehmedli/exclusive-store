import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
const FlashSales = () => {

  const [oclock, setOclock] = useState(3 * 86400 + 23 * 3600 + 19 * 60 + 56)
  useEffect(() => {
    const timer = setInterval(() => {
      setOclock(prev => {
        if (prev > 0) {
          return (prev - 1)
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

  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("../../../../public/Data/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  let flashSaleProducts = products.filter((item) => item.section == "flashSales");
  return (

    <section className="py-10 px-0">

      <div className='w-[800px] h-[150px] flex gap-[15px] items-center ml-[10px] mb-[18px]'>
      <div className='w-[800px] h-[150px] flex gap-[15px] items-center ml-[10px]'>
        <div className='w-[600px] h-[120px] flex flex-col '>
          <div className="w-[130px] h-[50px] flex gap-[15px] ">
            <div className="w-[25px] h-[50px] bg-[#DB4444] border-[none] rounded-[6px]"></div>
            <h3 className=" text-[#DB4444] text-[17px] font-bold flex items-center ">Today’s</h3>
          </div>
          <div className='w-[200px] h-[50px] text-[14px] font-medium flex ml-[220px]  gap-[40px]'>
            <h5>Days</h5>
            <h5>Hours</h5>
            <h5>Minutes</h5>
            <h5>Seconds</h5>
          </div>

          <div className='w-[800px] h-[50px] flex  gap-[70px]'>
            <h1 className=' text-[30px] font-medium'>Flash Sales</h1>
            <div className='w-[240px] h-[50px] flex  gap-[15px]' >
              <h1 className='text-[30px] font-bold ml-[4px] '> 0{days}</h1>
              <h1 className='text-[30px] text-[red] font-bold'>:</h1>
              <h1 className='text-[30px] font-bold ml-[4px] '>{hours}</h1>
              <h1 className='text-[30px] text-[red]  ml-[4px] font-bold'>:</h1>
              <h1 className='text-[30px] font-bold ml-[4px] '>{minutes}</h1>
              <h1 className='text-[30px] text-[red] ml-[4px] font-bold'>:</h1>
              <h1 className='text-[30px] font-bold ml-[13px]'>{seconds}</h1>
            </div>
          </div>

        </div>
      </div>
      <div className="flex gap-6 flex-wrap items-center justify-center">
        {flashSaleProducts.map((item) => (
          <Card item={item} />
        ))}
      </div>
      <div className="flex justify-center items-center mt-[60px] ">
        <button className="w-[230px] h-[56px] bg-[#DB4444] rounded-[4px] border-[none] text-[white]">View All Products</button>
      </div>
</div>
    </section>
  );
}

export default FlashSales