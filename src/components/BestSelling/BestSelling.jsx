import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";

const BestSelling = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/Data/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err));
  }, []);

  const flashSaleProducts = products.filter(
    (item) => item.section === "bestSelling"
  );

  return (
    <section className="py-10 px-0">
      <div className="flex flex-col gap-4 py-10">
        <div className='flex gap-4 items-center'>
          <div className='w-5 h-10 bg-[#DB4444] rounded-sm'></div>
          <span className='text-[#DB4444] font-[Poppins] font-medium text-[16px] leading-5'>This month</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[36px] font-semibold tracking-[4%] font-[Inter]">Best Selling Products</span>
          <button className="w-39.75 h-14 bg-[#DB4444] cursor-pointer text-white rounded-sm font-[Poppins] font-[16px]">View All</button>
        </div>
      </div>
      <div className="flex gap-6 flex-wrap items-center justify-center">
        {flashSaleProducts.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default BestSelling;