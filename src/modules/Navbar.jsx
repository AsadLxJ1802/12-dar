import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [activePage , setActivePage] = useState("/")

  return (
    <div className='w-[20%] h-full bg-gray-800 flex flex-col gap-5 p-5 overflow-y-auto'>
        <Link  onClick={() => setActivePage("/")}  className={`text-[25px] ${activePage === "/" ? "text-red-500" : "text-white"}`}  to={"/"}> Home</Link>
        <Link  onClick={() => setActivePage("/praducts")}  className={`text-[25px] ${activePage === "/praducts" ? "text-red-500" : "text-white"}`}  to={"/praducts"}> Praducts </Link>
        <Link  onClick={() => setActivePage("/categoris")} className={`text-[25px] ${activePage === "/categoris" ? "text-red-500" : "text-white"}`}    to={"/categoris"}> Categoris </Link>
    </div>
  )
}

export default Navbar
