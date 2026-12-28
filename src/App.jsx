import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Detail from './pages/Detail/Detail'
import About from './pages/About/About'
import BrowseCategory from './components/BrowseCategory/BrowseCategory'

const App = () => {
  return (
    <BrowserRouter>
    
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='product/:id' element={<Detail />} />
          <Route path='/about' element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App