import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import { Categoris, Praducts } from '../pages'

function Dashboard() {
  return (
    <div className='w-[80%] h-full bg-gray-300 overflow-y-auto'>
        <Routes>
            <Route path='/' element={<Home/>} />
            <Route path='/praducts' element={<Praducts/>} />
            <Route path='/categoris' element={<Categoris/>} />
        </Routes>
    </div>
  )
}

export default Dashboard