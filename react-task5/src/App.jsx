import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import PGList from './pages/PGList/PGList'
import PGDetail from './pages/PGDetail/PGDetail'
import TiffinList from './pages/TiffinList/TiffinList'
import TiffinDetail from './pages/TiffinDetail/TiffinDetail'
import Subscribe from './pages/Subscribe'
import NotFound from './pages/NotFound'
import Navbar from './Components/NavBar/Navbar'


const App = () => {
  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/pg' element={<PGList />} />
      <Route path='/pg/:id' element={<PGDetail />} />
      <Route path='/tiffin' element={<TiffinList />} />
      <Route path='/tiffin/:id' element={<TiffinDetail />} />
      <Route path='/subscribe' element={<Subscribe />} />
      <Route path='*' element={<NotFound />} />
      
    </Routes>
    </>
  )
}

export default App