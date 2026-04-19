import React, { useEffect, useState } from "react";

import Logo from "./Logo/Logo";
import Navmenu from "./Navmenu/Navmenu";
import Toggle from "../Buttons/Toggle";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-20 transition-all duration-300
      px-[2%] sm:px-[4%]
      ${scrolled ? "bg-black/80 backdrop-blur-md shadow-lg" : "bg-transparent"}`}
    >
      <div className="flex justify-between items-center h-22 px-4">

        <Logo />

        <Navmenu menuOpen={menuOpen} toggleMenu={toggleMenu} />

        <Toggle toggleMenu={toggleMenu} />

      </div>
    </div>
  );
}

export default Navbar;