import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logodark from '../../assets/images/logodark.png';
import logolight from '../../assets/images/logolight.png';
import { ChevronDown, LayoutGrid, X } from 'lucide-react';
//import darkMode from '../Dashboard/layout/DashboardLayout';
//import { useTheme } from "next-themes";

const Navbarhome = ({ modalOpen }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  // const { theme } = useTheme();
  const [scroll, setScroll] = useState(0)

  const location = useLocation();


  // Track scroll position
  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isHome = location.pathname === "/";
  const navbg = scroll > 50
    ? "bg-gray-900/40 backdrop-blur-xl"
    : "bg-transparent";
  // const navbg = isHome && scroll > 50
  //  ? theme === "dark"
  //       ? "bg-gray-900 text-white font-semibold backdrop-blur-md"
  //       : "bg-white text-black font-semibold backdrop-blur-md"
  //     : theme === "dark"
  //       ? "bg-transparent text-white"
  //       : "bg-transparent text-white";

  //       const navsubbg = isHome && scroll > 50
  //  ? theme === "dark"
  //       ? "bg-gray-900 text-white font-semibold backdrop-blur-md"
  //       : "bg-white text-black font-semibold backdrop-blur-md"
  //     : theme === "dark"
  //       ? "bg-black/40 text-white"
  //       : "bg-black/40 text-white";

  //           const navlogo = isHome && scroll > 50
  //  ? theme === "dark"
  //       ? logodark
  //       : logolight
  //     : theme === "dark"
  //       ? logolight
  //       : logodark


  return (
    <>
      {/* MAIN NAV */}
      <nav
        className={`${navbg} ${modalOpen ? "pointer-events-none blur-sm opacity-60" : ""} text-white px-6 isolate py-4 flex items-center w-full z-50 rounded-xl
        justify-between fixed top-0 left-0 transition-colors duration-300`}
      >
        {/* Logo */}
        <Link to={'/'}>
          <div className="flex items-center  gap-1" id="logo">
            <img src={logodark} alt="logo" className="h-16" />

          </div></Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8">
          <li className="hover:text-lime-400 text-lg cursor-pointer">

            <Link to={'/'}>Home</Link>
          </li>

          {/* About Dropdown Desktop */}
          <li
            className="relative">
            <div className='cursor-pointer'
              onMouseEnter={() => {
                if (window.leaveTimer) clearTimeout(window.leaveTimer)
                setOpenMenu("About");
              }
              }
              onMouseLeave={() => {
                window.leaveTimer = setTimeout(() => {
                  setOpenMenu(null);
                }, 300);
              }}
            >
              <span className="flex items-center gap-1 hover:text-lime-400 text-lg cursor-pointer">
                About <ChevronDown size={16} />
              </span>

              {openMenu === "About" && (
                <div className={`bg-black/90 absolute left-0 mt-3 w-48 rounded-xl p-4 
              shadow-xl border border-gray-700 `}>
                  <div className="flex flex-col gap-2">
                    <Link to={'/About'} className="hover:text-lime-400">About Us</Link>
                    {/* <Link to={'/team'} className="hover:text-lime-400">Team</Link> */}
                    <Link to={'/Careers'} className="hover:text-lime-400">Career</Link>
                  </div>
                </div>
              )}
            </div>
          </li>

          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/Portfolio'}>Projects</Link></li>
          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/Clients'}>Clients</Link></li>

          {/* Services Desktop */}
          <li
            className="relative">
            <div className='cursor-pointer'
              onMouseEnter={() => {
                if (window.leaveTimer) clearTimeout(window.leaveTimer)
                setOpenMenu("Service");
              }
              }
              onMouseLeave={() => {
                window.leaveTimer = setTimeout(() => {
                  setOpenMenu(null);
                }, 300);
              }}
            >
              <span className="flex items-center gap-1 hover:text-lime-400 text-lg">
                Services <ChevronDown size={16} />
              </span>

              {openMenu === "Service" && (
                <div className={`bg-black/90 absolute left-0 mt-3 w-48 rounded-xl p-4 
              shadow-xl border border-gray-700 `}>
                  <div className="flex flex-col gap-2">
                    <Link to={'/Service'} className="hover:text-lime-400">IT Services</Link>
                    <Link to={'/Business'} className="hover:text-lime-400">Business</Link>
                    <Link to={'/Hrsolution'} className="hover:text-lime-400">HR Solutions</Link>
                  </div>
                </div>
              )}
            </div>
          </li>

          <li className="hover:text-lime-400 text-lg cursor-pointer">
            <Link to={'/Blog'}>Blogs</Link>
          </li>
          <li className="hover:text-lime-400 text-lg cursor-pointer">
            <Link to={'/Contactus'}>Contact</Link>
          </li>
        </ul>

        {/* DESKTOP BUTTON */}
        <Link to={'/Contactus'} className="hidden md:block bg-lime-400 px-6 py-2 rounded-full text-black font-bold hover:bg-lime-300">
          Get Started
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(true)}
        >
          <LayoutGrid size={32} />
        </button>
      </nav>

      {/* MOBILE MENU DRAWER */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-black/95 z-50 p-6 pt-24 
        transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Close Button */}
        <button
          className="absolute top-6 right-6 text-white"
          onClick={() => setMobileOpen(false)}
        >
          <X size={32} />
        </button>

        {/* LINKS */}
        <ul className="flex flex-col gap-6 text-lg text-white">
          <Link to={'/'} onClick={() => setMobileOpen(false)}>Home</Link>

          {/* About Mobile Dropdown */}
          <div>
            <button
              className="flex items-center justify-between w-full"
              onClick={() =>
                setOpenMenu(openMenu === "About" ? null : "About")
              }
            >
              About <ChevronDown size={20} />
            </button>

            {openMenu === "About" && (
              <div className="mt-2 ml-4 flex flex-col gap-3 text-gray-300">
                <Link to={'/About'}>About Us</Link>
                {/* <Link to={'/team'}>Team</Link> */}
                <Link to={'/Careers'}>Career</Link>
              </div>
            )}
          </div>

          <Link to={'/Portfolio'}>Projects</Link>
          <Link to={'/Clients'}>Clients</Link>

          {/* Services Mobile Dropdown */}
          <div>
            <button
              className="flex items-center justify-between w-full"
              onClick={() =>
                setOpenMenu(openMenu === "Service" ? null : "Service")
              }
            >
              Services <ChevronDown size={20} />
            </button>

            {openMenu === "Service" && (
              <div className="mt-2 ml-4 flex flex-col gap-3 text-gray-300">
                <Link to={'/Service'}>IT Services</Link>
                <Link to={'/Business'}>Business</Link>
                <Link to={'/Hrsolution'}>HR Solutions</Link>
              </div>
            )}
          </div>

          <Link to={'/Blog'}>Blogs</Link>
          <Link to={'/Contactus'}>Contact</Link>

          <Link to={'/Contactus'} className="mt-6 bg-lime-400 px-6 py-2 rounded-full text-black font-bold hover:bg-lime-300">
            Get Started
          </Link>

        </ul>
      </div>
    </>
  );
};

export default Navbarhome;
