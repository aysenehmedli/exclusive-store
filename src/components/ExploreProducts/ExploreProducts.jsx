
import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
const  ExploreProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("../../../../public/Data/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  let ExploreProducts = products.filter((item) => item.section == "exploreProducts");
  return (
    <section className="py-10 px-0 flex flex-col gap-[30px] ">
          <div className="w-[150px] h-[50px] flex  ml-[10px] gap-[15px] ">
            <div className="w-[25px] h-[50px] bg-[#DB4444] border-[none] rounded-[6px]"></div>
            <h3 className=" text-[#DB4444] text-[17px] font-bold flex items-center ">Our Products</h3>
          </div>
          <h1 className=' text-[30px] font-medium ml-[10px] '>Explore Our Products</h1>
      <div className="flex gap-6 flex-wrap items-center justify-center">
        {ExploreProducts.map((item) => (
          <Card item={item} />
        ))}
      </div>
      <div className="flex justify-center items-center mt-[30px]">
        <button className="w-[230px] h-[56px] bg-[#DB4444] rounded-[4px] border-[none] text-[white]">View All Products</button>
      </div>
    </section>
  );

}

export default ExploreProducts