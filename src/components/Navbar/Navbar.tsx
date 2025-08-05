"use client"
import React from 'react'
import './Navbar.css'
import { useEffect, useState } from "react"
import { ModeToggle } from '../toggleBottom'
import { GiWaterSplash } from "react-icons/gi";


export default function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <nav
      className={`fixed  top-0 left-0 right-0 z-999 bg-nav  transition-transform duration-500 font-vazir py-3   ${showNavbar ? "translate-y-0" : "-translate-y-full "
        }`}
    >
     <div className='flex justify-between items-center px-3'>
       <div>
        <ModeToggle/>
      </div>
      <div className="flex ">
        
        <ul className='text-white flex space-x-5'>
          <li className='cursor-pointer'>خانه</li>
          <li className='cursor-pointer'>درباره ما </li>
          <li className='cursor-pointer'>نمونه کار</li>
          <li className='cursor-pointer'>محصولات</li>
        </ul>
      </div>
      <div className='text-3xl text-blue-400 cursor-pointer'>
        <GiWaterSplash />
      </div>
     </div>
    </nav>
  )
}


