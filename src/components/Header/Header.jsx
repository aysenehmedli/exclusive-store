import React from 'react'
import TopBar from '../TopBar/TopBar'
import Navbar from '../Navbar/Navbar'

const Header = () => {
  return (
    <div>
      <TopBar />
      <Navbar />
      <div className='border-[0.5px] border-[#7d7d7dbe]' />
    </div>
  )
}

export default Header