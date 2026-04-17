//Travelor\src\Components\Navbar\Navmenu\Navmenu.jsx
import { Link } from 'react-router-dom';
import {Icon} from '@iconify/react';
import React, { useState } from 'react';
import Logo from '../Logo/Logo';


function Navmenu({ menuOpen, toggleMenu}) {

    const [pagesOpen, setPagesOpen] =useState(false)
    {/*const [testimonialOpen, setTestimonialOpen] =useState(false)*/}
    const [tourguidOpen, setTourguideOpen] =useState(false)
  return (
    <>
    <ul className="lg:flex hidden items-start gap-10 text-white">
        <li><Link to="/" className="font-semibold text-lg hover:text-prim transition-colors
        duration-300">Home</Link></li>
        <li><Link to="/about" className="font-semibold text-lg hover:text-prim transition-colors
        duration-300">About Us</Link></li>
        <li className="relative group">
            <div className="cursor-pointer rounded-sm flex items-center font-figtree text-lg
            hover:text-prim transition-colors duration-300">
                Pages
                <Icon  
                    icon="ep:arrow-down-bold"
                    width="16"
                    height="16"
                    className="ms-2 transition-transform duration-300 group-hover:rotate-180"
                 />
            </div>
            <ul className="absolute left-0 top-full mt-2 w-56 bg-white shadow-lg rounded-xl 
            invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100
            group-hover:translate-y-0 transition-all duration-300 z-50 text-black">
                <li className="border-b border-gray-200 text-secondary font-medium">
                    <Link to="/services" className="block px-4 py-2 hover:translate-x-1 
                    transition">Services</Link>
                </li>
                <li className="border-b border-gray-200 text-secondary font-medium">
                    <Link to="/services/1" className="block px-4 py-2 hover:translate-x-1 
                    transition">Services Details</Link>
                </li>

                <li className="relative group/testimonial border-b border-gray-200">
                <div className="flex justify-between items-center px-4 py-2-pointer 
                text-secondary">
                    <span className="hover:translate-x-1 transition"> testimonial</span>
                    <Icon icon="ri:arrow-right-s-line" width="20" height="20"/>
                </div>

                    <ul className="absolute top-0 left-full min-w-52 bg-white rounded-e-xl invisible
                    opacity-0 translate-y-2 group-hover/testimonial:visible group-hover/testimonial:opacity-100 
                    group-hover/testimonial:translate-y-0 transition-all 
                    duration-300 ease-out">
                        <li className="border-b border-gray-200 text-secondary font-medium">
                            <Link to="/testimonial" className="block px-4 hover:translate-x-1 
                            transition">Testimonials</Link> 
                        </li>

                        <li className="text-secondary font-medium">
                            <Link to="/testimonial/1" className="block px-4 py-2
                            hover:translate-x-1 transition">Testimonial Details</Link>
                        </li>
                    </ul>
                </li>

                <li className="relative group/tourguide border-b border-gray-200">
                <div className="flex justify-between items-center px-4 py-2-pointer 
                text-secondary">
                    <span className="hover:translate-x-1 transition"> Tour Guide</span>
                    <Icon icon="ri:arrow-right-s-line" width="20" height="20"/>
                </div>

                    <ul className="absolute top-0 left-full min-w-52 bg-white rounded-e-xl invisible
                    opacity-0 translate-y-2 group-hover/tourguide:visible group-hover/tourguide:opacity-100 
                    group-hover/tourguide:translate-y-0 transition-all 
                    duration-300 ease-out">
                        <li className="border-b border-gray-200 text-secondary font-medium">
                            <Link to="/tourguide" className="block px-4 hover:translate-x-1 
                            transition">Tour Guide</Link> 
                        </li>

                        <li className="text-secondary font-medium">
                            <Link to="/tourguide/1" className="block px-4 py-2
                            hover:translate-x-1 transition">Tour Guide Details</Link>
                        </li>
                    </ul>
                </li>
                <li className="border-b border-gray-200 text-secondary font-medium">
                    <Link to="/faqs" className="block px-4 py-2 hover:translate-x-1 transition">
                    FAQS
                    </Link>
                </li>

                <li className="border-b border-gray-200 text-secondary font-medium">
                    <Link to="/pricing" className="block px-4 py-2 hover:translate-x-1 transition">
                    Pricing
                    </Link>
                </li>

                <li className="text-secondary font-medium">
                    <Link to="/error" className="block px-4 py-2 hover:translate-x-1 transition">
                    Error-404
                    </Link>
                </li>
            </ul>
        </li>
        <li><Link to="/destination" className="font-medium text-lg hover:text-prim transition-colors
        duration-300">Destinations</Link></li>

        <li><Link to="/tours" className="font-medium text-lg hover:text-prim transition-colors
        duration-300">Tours</Link></li>

        <li><Link to="/blogs" className="font-medium text-lg hover:text-prim transition-colors
        duration-300">Blog</Link></li>

        <li><Link to="/contact" className="font-medium text-lg hover:text-prim transition-colors
        duration-300">Contact</Link></li>
    </ul>

    {/* OVERLAY */}
<div
  onClick={toggleMenu}
  className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-30 transition-all duration-500 ${
    menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
  }`}
/>

{/* SIDEBAR */}
<div
  className={`fixed top-0 left-0 h-screen w-full sm:w-[85%] md:w-[70%] lg:w-[45%] xl:w-[35%]
  bg-gradient-to-b from-black via-black/95 to-black/90 text-white z-40
  px-5 sm:px-8 py-6 sm:py-10 lg:py-14
  transform transition-transform duration-700 ease-in-out
  ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
>

  {/* CLOSE BUTTON */}
  <button
    onClick={toggleMenu}
    className="absolute top-4 right-4 sm:top-6 sm:right-6 
    bg-yellow text-black p-2 rounded-md shadow-lg 
    hover:scale-110 transition-all duration-300"
  >
    <Icon icon="material-symbols-light:close" width="22" height="22" />
  </button>

  {/* CONTENT WRAPPER */}
  <div className="h-full flex flex-col justify-between overflow-y-auto">

    {/* TOP CONTENT */}
    <div>

      <Logo />

      {/* HERO TEXT */}
      <div className="mt-6 sm:mt-8 space-y-3 max-w-md">

        <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-white/90 leading-snug">
          It's Time For Travelling
        </h3>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-prim leading-tight">
          Plan Your Next Holiday
        </h2>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Travel is a multi-award-winning strategy and content creation agency that
          specializes in travel marketing and touring experiences worldwide.
        </p>

      </div>

      {/* PRICING */}
      <div className="mt-8 sm:mt-10">

        <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4">
          Don’t Miss These Offers
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">

          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <span className="text-prim text-base md:text-xl font-bold">M599.99</span>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Basic Package</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 scale-105">
            <span className="text-prim text-base md:text-xl font-bold">M999.99</span>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Pro Package</p>
          </div>

          <div className="text-center p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <span className="text-prim text-base md:text-xl font-bold">M1699.99</span>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">Full Package</p>
          </div>

        </div>

      </div>

    </div>


    {/* Social media*/}
    <div className="mt-10 pb-6">
  <p className="text-xs sm:text-sm text-gray-400 mb-3">
    Your next destination starts here, follow us for More.
  </p>

  <ul className="flex flex-wrap gap-3">
    {/* TWITTER */}
    <li className="group relative inline-flex h-[44px] w-[44px] sm:h-[50px] sm:w-[50px]">
      <span className="absolute inset-0 rounded-full bg-yellow opacity-20 blur-md transition-all duration-500 group-hover:opacity-60 group-hover:scale-125"></span>

      <a
        href="https://x.com"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 h-full w-full flex items-center justify-center bg-secondary text-white rounded-full shadow-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-yellow group-hover:text-black"
      >
        <Icon icon="codicon:twitter" width="18" height="18" />
      </a>
    </li>

    {/* FACEBOOK */}
    <li className="group relative inline-flex h-[44px] w-[44px] sm:h-[50px] sm:w-[50px]">
      <span className="absolute inset-0 rounded-full bg-blue-600 opacity-20 blur-md transition-all duration-500 group-hover:opacity-60 group-hover:scale-125"></span>

      <a
        href="https://www.facebook.com/share/1DbYnUZyu3/"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 h-full w-full flex items-center justify-center bg-secondary text-white rounded-full shadow-md transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-blue-600"
      >
        <Icon icon="mdi:facebook" width="18" height="18" />
      </a>
    </li>

    {/* INSTAGRAM */}
    <li className="group relative inline-flex h-[44px] w-[44px] sm:h-[50px] sm:w-[50px]">
      <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 opacity-20 blur-md transition-all duration-500 group-hover:opacity-60 group-hover:scale-125"></span>

      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 h-full w-full flex items-center justify-center bg-secondary text-white rounded-full shadow-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:via-purple-500 group-hover:to-yellow-400"
      >
        <Icon icon="mdi:instagram" width="18" height="18" />
      </a>
    </li>

    {/* YOUTUBE */}
    <li className="group relative inline-flex h-[44px] w-[44px] sm:h-[50px] sm:w-[50px]">
      <span className="absolute inset-0 rounded-full bg-red-600 opacity-20 blur-md transition-all duration-500 group-hover:opacity-60 group-hover:scale-125"></span>

      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 h-full w-full flex items-center justify-center bg-secondary text-white rounded-full shadow-md transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-red-600"
      >
        <Icon icon="mdi:youtube" width="18" height="18" />
      </a>
    </li>
  </ul>
</div>




<ul className="space-y-5 lg:hidden block">
    <li><Link to="/" className="font-medium text-lg hover:text-prim 
    transition-colors duration-300">Home</Link> </li>
    <li><Link to="/about" className="font-medium text-lg hover:text-prim 
    transition-colors duration-300">About</Link> </li>
    <li className="relative">
      <span
      onClick={() => {
        setPagesOpen(!pagesOpen);
        setTourguideOpen(false);
      }}
      className="curso-pointer flex items-center text-lg font-medium">
        pages
        <Icon 
        icon="ep:arrow-down-bold"
        width="16"
        height="16"
        className={`ms-2 transition-transform duration-300-300 $
          {pagesopen ? "rotate-180" : ""}`}/>

      </span>

      <ul className={`mt-2 text-white border border-gray-50/10
        shadow-lg rounded-xl transition-all duration-300 z-50 w-fit
        lg:min-w-full min-w-50 ${pagesOpen ? 
          "opacity-100 visible transtlate-y-0 h-auto" : "opacity-0 invisible h-0"}`}>
            <li>
              <Link to="/services" className="block px-4 py-2 
              hover:translate-x-1 transition">
                Services
              </Link>
            </li>

            <li>
              <Link to="/services/1" className="block px-4 py-2 
              hover:translate-x-1 transition">
                Services Details
              </Link>
            </li>

            <li>
              <Link to="/testimonials" className="block px-4 py-2 
              hover:translate-x-1 transition">
                Testimonials
              </Link>
            </li>

           <li className="relative">
            <div onClick={() => {
              setTourguideOpen(!tourguidOpen);
            }} 
            className="flex justify-between items-center px-4 py-2
            cursor-pointer"
            >
              <span>Tour Guide</span>
              <Icon
                  icon="ri:arrow-right-s-line"
                  width="20"
                  height="20"
                  className={`transition-transform $
                    {tourguidOpen ? "rotate-90" : ""}`}
              />
              </div>
              <ul className={`min-w-52 bg-white/20 text-white
                overflow-hidden transition-all duration-300
                ease-in-out ${tourguidOpen ? "max-h-40 opacity-100 translate-y-0" : "max-h-0 opacity-0 translate-y-1"}`}>
                  <li className="border-b border-gray-50/20">
                  <Link to="/tourguid" className="block px-4
                  py-2 hover:translate-x-1 transition">
                    Tour Guide
                    </Link>
                    </li>

                    <li >
                  <Link to="/tourguid/1" className="block px-4
                  py-2 hover:translate-x-1 transition">
                    Tour Guide Details
                    </Link>
                    </li>
                </ul>
              </li> 
              <li>
                <Link to="/faqs" className="block px-4 py-2
                hover:translate-x-1 transition">FAQS</Link>
              </li>

              <li>
                <Link to="/pricing" className="block px-4 py-2
                hover:translate-x-1 transition">Pricing</Link>
              </li>
      </ul>
    </li>
    <li>
      <Link to="/destination" className=" font-medium tex-lg
      hover:text-prim transition-colors duration-300">Destination</Link>
    </li>
    <li>
      <Link to="/tours" className=" font-medium tex-lg
      hover:text-prim transition-colors duration-300">Tours</Link>
    </li>
    <li>
      <Link to="/blog" className=" font-medium tex-lg
      hover:text-prim transition-colors duration-300">Blog</Link>
    </li>
    <li>
      <Link to="/contact" className=" font-medium tex-lg
      hover:text-prim transition-colors duration-300">Contact</Link>
    </li>
</ul>

  </div>

</div>
    </>
  )
}

export default Navmenu
