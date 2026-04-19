//Travelor\src\Components\Navbar\Navmenu\Navmenu.jsx
import { Link } from 'react-router-dom';
import {Icon} from '@iconify/react';
import Logo from '../Logo/Logo';


function Navmenu({ menuOpen, toggleMenu}) {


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

    {/* navmenu visibility*/}
<div
  onClick={toggleMenu}
  className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-30 transition-opacity duration-500
  ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
/>

{/* SIDEBAR */}
     <div
      onClick={(e) => e.stopPropagation()}
      className={`fixed top-0 right-0 h-screen w-full sm:w-[85%] md:w-[70%] lg:w-[45%] xl:w-[20%]
      bg-[#0f172a] backdrop-blur-xl border-l border-white/10 text-white z-40
      px-5 sm:px-8 py-6 sm:py-10 lg:py-14
      shadow-2xl shadow-black/60
      transform transition-transform duration-700 ease-in-out
      overflow-y-auto sidebar-scroll
      ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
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
  <div className="flex flex-col h-full justify-between pb-10 md:pb-14">

  {/* TOP */}
  <div>

    {/* PROFILE */}
    <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold animate-textGlow">Dollar</h2>
          <p className="text-sm text-gray-400">dollar@gmail.com</p>
        </div>
    </div>

    <hr className="border-gray-700 mb-4" />

    {/* NAVIGATION */}
    <div className="space-y-2">
      {/* DARK MODE */}
      <button className="flex items-center justify-between w-full px-3 py-2 rounded-full hover:bg-gray-800 transition">        <div className="flex items-center gap-3">
          <Icon icon="mdi:moon" />
          <span>Dark mode </span>
        </div>

        <div className="toggle-switch">
          <div className="toggle-dot"></div>
        </div>
      </button>

        <SidebarItem to="/" icon="mdi:view-dashboard" label="Dashboard" onClick={toggleMenu} />
        <SidebarItem to="/categories" icon="mdi:apps" label="Categories" onClick={toggleMenu} />
        <SidebarItem to="/settings" icon="mdi:cog" label="Settings" onClick={toggleMenu} />
        <SidebarItem to="/contacts" icon="mdi:flash" label="Contacts" onClick={toggleMenu} />

        <SidebarItem to="/accommodation" icon="mdi:office-building" label="Accommodation"  onClick={toggleMenu} />
        <SidebarItem to="/culture" icon="mdi:account-group" label="Culture"  onClick={toggleMenu} />
        <SidebarItem to="/food" icon="mdi:silverware-fork-knife" label="Food & Drinks"  onClick={toggleMenu} />
        <SidebarItem to="/explore" icon="mdi:earth" label="Explore"  onClick={toggleMenu} />
        <SidebarItem to="/partnership" icon="mdi:handshake" label="Partnership"  onClick={toggleMenu} />

      
    </div>

    <hr className="border-gray-700 my-4" />
  </div>

  {/* LOGOUT */}
  <div className="mt-auto mb-10">
    <Link
        to="/login"
        className="w-full bg-secondary hover:bg-prim text-white rounded-full py-3 flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 mt-5 mb-10"
      >
        <Icon icon="mdi:logout" />
        Logout
      </Link>
    </div>

</div>
  

</div>
    </>
  )
}

export default Navmenu


function SidebarItem({ icon, label, to, onClick, badge }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center justify-between px-3 py-2 rounded-full 
      hover:bg-gray-800 transition-all duration-300 hover:translate-x-1"
    >
      <div className="flex items-center gap-3">
        <Icon icon={icon} />
        <span>{label}</span>
      </div>

      {badge && (
        <span className="linked-badge">
          {badge}
        </span>
      )}
    </Link>
  );
}