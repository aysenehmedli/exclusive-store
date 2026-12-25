import React from 'react'
import Hero from '../../components/Hero/Hero'
import FlashSales from '../../components/FlashSales/FlashSales'
import BrowseCategory from '../../components/BrowseCategory/BrowseCategory'
import BestSelling from '../../components/BestSelling/BestSelling'
import MusicPromoBanner from '../../components/MusicPromoBanner/MusicPromoBanner'
import ExploreProducts from '../../components/ExploreProducts/ExploreProducts'
import NewArrival from '../../components/NewArrival/NewArrival'
import DeliveryFeatures from '../../components/DeliveryFeatures/DeliveryFeatures'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className='mx-[8%]'>
      <Hero />
      <FlashSales />
      <BrowseCategory />
      <BestSelling />
      <MusicPromoBanner />
      <ExploreProducts />
      <NewArrival />
      <DeliveryFeatures />
      
     
    </div>
  )
}

export default Home