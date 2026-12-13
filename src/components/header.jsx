import "../App.css";
import React, { useEffect, useState } from "react";
import "aos/dist/aos.css";
import KinethixLogo from "../images/Kinethix_White.png";

function Header() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    setInterval(() => setTime(new Date()), 1000);
  }, []);

  // Section offsets are hard-coded scroll positions; preventDefault stops the
  // browser's own instant jump to the href hash from racing the smooth scroll.
  const handleNavClick = (e, options) => {
    e.preventDefault();
    window.scrollTo(options);
  };

  return (
    <nav className="flex justify-center overflow-hidden py-8 max-sm:hidden max-md:hidden md:px-10 lg:px-28 max-lg:px-20 xl:px-36">
      {/* Center */}
      <div
        data-aos="fade-down"
        data-aos-duration="1500"
        className="w-full text-white text-[13px]"
      >
        <div className="flex justify-center items-center space-x-14 font-bold">
          <span className="hover:animate-pulse">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, { top: 0, behavior: "smooth" })}
              className="px-5 mx-2 hover:underline md:px-2"
            >
              Home
            </a>
          </span>
          <span className="hover:animate-pulse">
            <a
              href="#introSection"
              onClick={(e) => handleNavClick(e, { top: 950, behavior: "smooth" })}
              className="px-5 mx-2 hover:underline md:px-2"
            >
              About Me
            </a>
          </span>
          <span className="hover:animate-pulse drop-shadow-glow">
            <img
              src={KinethixLogo}
              alt="Kinethix Logo"
              className="w-[60px]"
            />
          </span>
          <span className="hover:animate-pulse">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, { top: 2700, behavior: "smooth" })}
              className="px-5 mx-2 hover:underline md:px-2"
            >
              Projects
            </a>
          </span>
          <span className="hover:animate-pulse">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, { top: 5200, behavior: "smooth" })}
              className="px-5 mx-2 hover:underline md:px-2"
            >
              Contact
            </a>
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Header;
