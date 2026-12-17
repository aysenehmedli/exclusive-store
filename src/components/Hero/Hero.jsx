import React from 'react'
import CategorySidebar from '../CategorySidebar/CategorySidebar'
import HeroSlider from '../HeroSlider/HeroSlider'

const Hero = () => {
    return (
        <section className="flex flex-col md:flex-row items-start justify-between gap-6 ">
            <CategorySidebar />
            <HeroSlider />
        </section>
    )
}

export default Hero