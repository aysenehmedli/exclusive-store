import React from 'react'
import ProductDetail from '../../components/ProductDetail/ProductDetail'
import SimilarProducts from '../../components/SimilarProducts/SimilarProducts'

const Detail = () => {
  return (
    <div className='mx-[8%]'>
      <ProductDetail />
      <SimilarProducts/>
    </div>
  )
}

export default Detail