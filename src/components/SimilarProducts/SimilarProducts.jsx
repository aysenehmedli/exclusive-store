import React, { useEffect, useState } from 'react'
import Card from '../Card/Card'

const SimilarProducts = ({ detail }) => {
  const [product, setProduct] = useState([])
  useEffect(() => {
    fetch("../../../public/Data/db.json")
      .then((res) => res.json())
      .then((data) => setProduct(data.products))


  }, [])

  let similar = product.filter((item) => item.category == detail?.category && item.id != detail?.id)



  return (
    <section className='my-40 h-[70vh]'>
      <div className='flex gap-4 items-center'>
        <div className='w-4 h-8 bg-[#DB4444] rounded-sm'></div>
        <span className='text-[#DB4444] font-[Poppins] font-semibold text-[16px] leading-5'>Related Item</span>
      </div>
      <div className='flex gap-8 flex-wrap my-15'>
        {similar.length == 0 ? (<span className='font-[Poppins] text-[24px] text-[#DB4444]'>No Similar Product ...</span>) : (similar.map((item)=>{
          return <Card item={item}/>
        }))}
      </div>
    </section>
  )
}

export default SimilarProducts