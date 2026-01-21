import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logodark.png';
import Topbar from './TopBar.jsx'
// import Snow from '../shared/Snow.jsx';
import { ChevronDown, LayoutGrid, X } from 'lucide-react';

const Navbarcommon = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
 const [scrollDir, setScrollDir] = useState("down")
   const [scroll, setScroll] = useState(0)

 
  const location = useLocation();
  
   // Track scroll position
useEffect(() => {
  let lastScroll = window.scrollY;
  const handleScroll = () => {
    setScroll(window.scrollY);
    setScrollDir(window.scrollY > lastScroll ? "down" : "up");
    lastScroll = window.scrollY;
  };
  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  // const navbg = scroll > 50
  // ? "bg-gray-900/40 backdrop-blur-xl" 
  // : "bg-transparent"

  return (
    <>
    <div className="hidden md:block" >
    <Topbar />
    {/* <Snow/> */}
    </div>
      {/* MAIN NAV */}
   <nav
  className={`
    bg-gray-900/40 backdrop-blur-xl
    w-full fixed z-50 rounded-xl
    transition-all duration-300
    ${scrollDir === "up" ? "top-12" : "top-0"}
  `}
>
    <div className='w-full max-w-[1320px] mx-auto px-8 sm:px-6 py-3 flex 
    items-center justify-between rounded-xl text-white'>

        {/* Logo */}
        <Link to={'/'}>
        <div className="flex items-center gap-3">
          <img src={logo} alt="logo" className="h-15" />
        </div></Link>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8">
          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/'}>Home</Link></li>

          {/* About Dropdown Desktop */}
          <li
            className="relative">
              <div className='cursor-pointer'
            onMouseEnter={()=>{
              if(window.leaveTimer) clearTimeout(window.leaveTimer)
                 setOpenMenu("About");}
            }
            onMouseLeave={() =>{
window.leaveTimer = setTimeout(()=>
{              setOpenMenu(null);
}, 300);
            } }
          >
            <span className="flex items-center gap-1 hover:text-lime-400 text-lg cursor-pointer">
              About <ChevronDown size={16} />
            </span>

            {openMenu === "About" && (
              <div className="absolute left-0 mt-3 w-48 bg-black/90 rounded-xl p-4 
              shadow-xl border border-gray-700 backdrop-blur-md">
                <div className="flex flex-col gap-2 text-gray-200">
                  <Link to={'/About'} className="hover:text-lime-400">About Us</Link>
                  {/* <Link to={'/team'} className="hover:text-lime-400">Team</Link> */}
                  <Link to={'/Careers'} className="hover:text-lime-400">Career</Link>
                </div>
              </div>
            )}
            </div>
          </li>

          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/portfolio'}>Projects</Link></li>
<li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/Clients'}>Clients</Link></li>
          {/* Services Desktop */}
       <li
            className="relative">
              <div className='cursor-pointer'
            onMouseEnter={()=>{
              if(window.leaveTimer) clearTimeout(window.leaveTimer)
                 setOpenMenu("Service");}
            }
            onMouseLeave={() =>{
window.leaveTimer = setTimeout(()=>
{              setOpenMenu(null);
}, 300);
            } }
          >
            <span className="flex items-center gap-1 hover:text-lime-400 text-lg">
              Services <ChevronDown size={16} />
            </span>

            {openMenu === "Service" && (
              <div className="absolute left-0 mt-3 w-48 bg-black/90 rounded-xl p-4 shadow-xl border border-gray-700 backdrop-blur-md">
                <div className="flex flex-col gap-3 text-gray-200">
                  <Link to={'/Service'} className="hover:text-lime-400">IT Services</Link>
                  <Link to={'/Business'} className="hover:text-lime-400">Business</Link>
                  <Link to={'/Hrsolution'} className="hover:text-lime-400">HR Solutions</Link>
                </div>
              </div>
            )}
            </div>
          </li>

          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/Blog'}>Blogs</Link></li>
          <li className="hover:text-lime-400 text-lg cursor-pointer"><Link to={'/Contactus'}>Contact</Link></li>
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
        </div>
      </nav>

      {/* MOBILE MENU DRAWER */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-black/95 z-50 p-6 pt-24 
        transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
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

          <Link to={'/Contactus'} className="mt-6 bg-lime-400 px-4 py-2 rounded-full text-black
           font-bold hover:bg-lime-300">
            Get Started
          </Link>
        </ul>
      </div>
      
    </>
  );
};

export default Navbarcommon;
