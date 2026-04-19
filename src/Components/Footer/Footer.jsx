



{/*
    import React, { useState } from 'react';


        const [pagesOpen, setPagesOpen] =useState(false)
    const [testimonialOpen, setTestimonialOpen] =useState(false)
    const [tourguidOpen, setTourguideOpen] =useState(false)
    <div className="h-full flex flex-col justify-between overflow-y-auto">

    <div>

      <Logo />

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


    <div className="mt-10 pb-6">
  <p className="text-xs sm:text-sm text-gray-400 mb-3">
    Your next destination starts here, follow us for More.
  </p>

  <ul className="flex flex-wrap gap-3">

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
      className="cursor-pointer flex items-center text-lg font-medium">
        pages
        <Icon 
        icon="ep:arrow-down-bold"
        width="16"
        height="16"
        className={`ms-2 transition-transform duration-300-300 ${pagesOpen ? "rotate-180" : ""}`}/>

      </span>

      <ul className={`mt-2 text-white border border-gray-50/10
        shadow-lg rounded-xl transition-all duration-300 z-50 w-fit
        lg:min-w-full min-w-50 ${pagesOpen ? 
          "opacity-100 visible translate-y-0 h-auto" : "opacity-0 invisible h-0"}`}>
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
                  className={`transition-transform ${tourguidOpen ? "rotate-90" : ""}`}
              />
              </div>
              <ul className={`min-w-52 bg-white/20 text-white
                overflow-hidden transition-all duration-300
                ease-in-out ${tourguidOpen ? "max-h-40 opacity-100 translate-y-0" : "max-h-0 opacity-0 translate-y-1"}`}>
                  <li className="border-b border-gray-50/20">
                  <Link to="/tourguide" className="block px-4
                  py-2 hover:translate-x-1 transition">
                    Tour Guide
                    </Link>
                    </li>

                    <li >
                  <Link to="/tourguide/1" className="block px-4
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

  </div>*/}