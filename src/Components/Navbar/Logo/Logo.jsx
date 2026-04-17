//C:\Users\maiss\Downloads\WORK\work\TourismPlan\TourApp\Travelor\src\Components\Navbar\Logo\Logo.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import LogoImg from "../../../assets/LOGO(PNG).png";   // <-- update path if needed


function Logo({ className=""}) {
  return (
    <>
    <Link to="/" className="logo cursor-pointer flex items-center">
      <img 
        src={LogoImg} 
        alt="Travelo Logo" 
        className="h-10 md:h-14 object-contain transition-transform duration-300 hover:scale-105"
      />
    </Link>
  </>
  )
}

export default Logo
