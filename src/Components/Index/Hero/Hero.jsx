import React, { useEffect } from "react";

import Background from "../../../assets/mountains-lake-twilight-reflection-horizon-branches-11570389914xmnqpt3g62.jpg";
import Background1 from "../../../assets/gyu5.jpg";
import Cloud1 from "../../../assets/White_Small_Cloud_PNG_Clipart-879.png";
import Cloud2 from "../../../assets/pngimg.com - cloud_PNG112271.png";
import Background2 from "../../../assets/jrtutru.jpg";
import plan from "../../../assets/pngtree-isolated-white-background-vector-icon-of-airplane-travel-routes-vector-png-image_47941946-2609896337.png";
import heroimg from "../../../assets/ChatGPT Image Apr 19, 2026, 10_58_30 AM.png";

import Mainbtn from "../../Buttons/Mainbtn";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

function Hero() {

  useEffect(() => {
  const handleMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelectorAll(".parallax").forEach((el) => {
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
  };

  window.addEventListener("mousemove", handleMove);
  return () => window.removeEventListener("mousemove", handleMove);
}, []);
  return (
    <section className="hero relative min-h-screen w-full overflow-hidden bg-black pb-10 md:pb-54">
      <div className="absolute inset-0 z-0">

        {/* LAYER 1: MAIN BACKGROUND (BREATHING ZOOM) */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-110 animate-zoomSlow"
            style={{
              backgroundImage: `url(${Background})`,
            }}
          />

          {/* LAYER 2: FLOATING LIGHT IMAGE */}
          <img
            src={Background1}
            alt="light overlay"
            className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none animate-floatSlow mix-blend-screen"
          />

          {/* LAYER 3: SECONDARY DEPTH LAYER */}
          <img
            src={Background2}
            alt="decorative layer"
            className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none animate-driftSlow"
          />

          {/* LAYER 4: CINEMATIC LIGHT GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/70 animate-fadePulse" />

      </div>
      

      {/* LAYER 5: CONTENT */}
      <div className="relative z-10 mx-auto px-5 sm:px-8 md:px-12 flex items-center min-h-screen">

        <div className="w-full flex flex-col xl:flex-row items-center">

          <div className="hero-content w-full xl:ps-12.5 z-10">

            <h3 className="text-5xl md:text-6xl lg:text-7xl text-white leading-tight">

              <span className="block text-6xl md:text-7xl lg:text-5xl font-kaushan font-semibold bg-gradient-to-r from-amber-300 via-yellow-500 to-white bg-clip-text text-transparent">
                  Discover
                </span>

            </h3>
            <h1 className="!font-kaushan font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[90px] text-white hero-title leading-tight">
              Kingdom In The Sky</h1>

            <div className="mt-5 md:mt-10">
              <p className="text-white pera-text">
                Explore Lesotho beyond the expected
              </p>
              <Mainbtn className='mb-8' text={"Get In Touch"}/>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0 text-gray-50">
                <span className="follow-icons">Follow Us</span>
                <ul className="flex items-center space-x-3">
                  <li>
                    <Link to="https://www.facebook.com/"
                    className="hover:text-prim 
                    hover:-translate-y-2 transition-all
                    duration-300">
                      <Icon icon="ic:baseline-facebook"
                      width="24"
                      height="24"/>
                    </Link>
                  </li>
                  <li>
                    <Link to="https://www.instagram.com/"
                    className="hover:text-prim 
                    hover:-translate-y-2 transition-all
                    duration-300">
                      <Icon icon="lets-icons:insta"
                      width="24"
                      height="24"/>
                    </Link>
                  </li>
                  <li>
                    <Link to="https://www.linkedin.com/"
                    className="hover:text-prim 
                    hover:-translate-y-2 transition-all
                    duration-300">
                      <Icon icon="ri:linkedin-fill"
                      width="24"
                      height="24"/>
                    </Link>
                  </li>
                  <li>
                    <Link to="https://www.youtube.com/"
                    className="hover:text-prim 
                    hover:-translate-y-2 transition-all
                    duration-300">
                      <Icon icon="mdi:youtube"
                      width="24"
                      height="24"/>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          
          </div>

        <div className="hero-image w-full xl:w-1/2 relative flex justify-center items-center xl:absolute xl:right-[35px] xl:bottom-0 mt-10 xl:mt-0 h-auto">

          {/* Image Container with Smart Shadow */}
          <div className="relative flex justify-center items-center w-full">
            <img
              src={heroimg}
              alt="hero-img"
              className="w-[90%] md:w-[80%] xl:w-[50%] h-auto object-contain z-[2] xl:translate-y-[15px] relative"
            />
            
            {/* SMART HORIZONTAL SHADOW - Aligned with sun/light direction */}
            <div 
              className="absolute bottom-0 z-[1] pointer-events-none
                         w-[85%] md:w-[78%] xl:w-[48%]
                         h-[25px] md:h-[35px] xl:h-[45px]
                         rounded-[50%]
                         bg-gradient-to-t from-black/60 via-black/30 to-transparent
                         blur-md md:blur-lg"
              style={{
                // Light direction: from top-left to bottom-right
                // Creates shadow that spreads across bottom edges
                left: '50%',
                transform: 'translateX(-70%) skewX(-64deg) translateY(20px)',
                filter: 'blur(7px) drop-shadow(0 4px 6px rgba(0,0,0,0.3))',
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)'
              }}
            />

            {/* Secondary shadow layer for softer edge spread */}
            <div 
              className="absolute bottom-0 z-[1] pointer-events-none
                         w-[95%] md:w-[88%] xl:w-[55%]
                         h-[15px] md:h-[20px] xl:h-[25px]
                         rounded-[50%]
                         blur-lg"
              style={{
                left: '50%',
                transform: 'translateX(-50%) skewX(-5deg) translateY(12px)',
                background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
              }}
            />
          </div>

          <div className="plan absolute w-[320px] h-auto top-[100px] left-[330px]
              xl:block hidden transform scale-x-[-1] rotate-[-30deg]">
            <img src={plan} alt="plan-img" className="planimg h-full w-full" />
          </div>

          <div
            className="offer flex flex-col items-center justify-center 
absolute bottom-6 right-4 sm:bottom-10 sm:right-6 md:bottom-[60px] md:right-[40px]
bg-transparent text-white animate-offerFloat animate-offerTilt">

            <span className="text-sm uppercase tracking-widest text-gray-200">
              Get Up To
            </span>

            <span className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,200,100,0.6)]">
              50%
            </span>

            <span className="text-sm uppercase tracking-wide text-gray-300">
              Discount
            </span>

          </div>

        </div>



        <div className="circle-area">

            

            {/*HEARTBEAT LINE */}
            <div className="heartbeat">
            <svg viewBox="0 0 500 100" preserveAspectRatio="none">
              <path id="ecgPath"
                d="M0,50 L60,50 L80,20 L100,80 L120,50 L200,50 L220,30 L240,70 L260,50 L500,50"
              />

              {/* moving circles */}
              <circle className="pulse-dot" r="3" />
              <circle className="pulse-dot pulse-dot-2" r="3" />
            </svg>
          </div>


            {/* SHAPES */}
            <div className="shape shape-triangle parallax"></div>
            <div className="shape shape-square parallax"></div>

            

          </div>

        </div>
        
        {/*end of content*/}
              </div>
        {/* CLOUDS LAYER */}
        <div className="absolute bottom-0 left-0 w-full z-[15] pointer-events-none">

          <img
            src={Cloud1}
            alt="cloud1"
            className="cloud1 absolute bottom-0 left-10 w-[280px] md:w-[380px] opacity-80 animate-floatSlow"
          />

          <img
            src={Cloud2}
            alt="cloud2"
            className="cloud2 absolute bottom-0 right-10 w-[320px] md:w-[420px] opacity-70 animate-floatSlow"
          />

        </div>

    </section>
  );
}

export default Hero;