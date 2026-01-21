import React,{useState, useEffect} from 'react'
import { motion, AnimatePresence } from "framer-motion";
import {Link} from 'react-router-dom';
import slider1 from '../../assets/images/slider1.png';
import slider2 from '../../assets/images/slider2.png';
import slider3 from '../../assets/images/slider3.png';
import Navbar from './NavbarHome.jsx';
import like from '../../assets/images/icons/like.gif';
import bulb from '../../assets/images/icons/bulb.gif';
import info from '../../assets/images/icons/info.gif';
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import Social from './Social.jsx';
import {ThumbsUp, Lightbulb} from 'lucide-react';
import ContactPopup from '../auth/contactPopup.jsx';
import './slider.css';

const Slider = () => {

  const socials = [
    
    {
      icon: <FaLinkedinIn />,
      link: "https://www.linkedin.com/company/digital-triumph-private-limited/",
      label: "LinkedIn",
    },
    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/digital_triumph/",
      label: "Instagram",
    },
    {
      icon: <FaFacebookF />,
      link: "https://www.facebook.com/digitaltriumph.in",
      label: "Facebook",
    },
  ];

    const slides=[
        {
            id: 1,
            title: "IT SERVICES",
    subtitle:
      "Web Application Development, Mobile Application Development, Custom Software Development & Cloud Services & Data Management.",
    badge: "Fast & Reliable IT Solution",
    image: slider1,
    
  },
  {
    id: 2,
    title: "BUSINESS",
    subtitle:
      "Branding, Branding Name, Brand Guidelines, Strategy and Digital Marketing.",
    badge: "Trusted & Secure",
    image:
      slider2,
  },
  {
    id: 3,
    title: "HR SOLUTIONS",
    subtitle:
      "Contract Staffing, recruitment, executive Search, Recruitment Process Outsourcing and Compliance Management.",
    badge: "Trusted & Secure",
    image:
      slider3,
  },
];
  const [index, setIndex] = useState(0);
  const [animatedIndex, setAnimatedIndex] = useState(0);
    const [showPopup, setShowPopup] = useState(false);
useEffect(() => {
  const shown = sessionStorage.getItem("contactPopupShown");
  if (!shown) {
    setShowPopup(true);
    sessionStorage.setItem("contactPopupShown", "true");
  }
}, []);

  useEffect(()=>{
    const interval = setInterval(()=>{
        setIndex((prev)=>(prev + 1) % slides.length);
        setAnimatedIndex((prev)=>(prev + 1) % slides.length);
    }, 5000);
    return ()=> clearInterval(interval);
  }, []);
 const current = slides[index];
 const animatedSlide = slides[animatedIndex];
const handlePrev = () => {
  //setAnimatedIndex(index);
  setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
};

const handleNext = () => {
 // setAnimatedIndex(index);
  setIndex((prev) => (prev + 1) % slides.length);
};

    return (
        <>
        {showPopup && <ContactPopup className="z-50" onClose={() => setShowPopup(false)} />}
        <Navbar modalOpen={showPopup}/>
    <section className="relative w-full h-[95vh] sm:h-[99vh] overflow-hidden bg-black text-white">

      {/* Background Fade Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={current.id}
          src={current.image}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.3 }}
        />
      </AnimatePresence>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Social Icons Left */}
      <div className="absolute left-5 sm:left-6 top-1/2 -translate-y-1/2
       hidden md:flex sm:flex flex-col space-y-4 z-20">
        {socials.map((item, i) => (
          <Link
            key={i}
to={item.link}
target="_blank"
aria-label={item.label}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-900/80 hover:bg-lime-400 hover:text-black transition text-white
             rounded-full flex items-center justify-center cursor-pointer"
          >
            {item.icon}
          </Link>
        ))}
      </div>

     {/* Hero Content */}
<div className="relative z-10 container mx-auto mt-10 px-5 sm:px-10 h-full flex items-center">

  <AnimatePresence mode="wait">
    <motion.div
      key={animatedSlide.id}
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="max-w-xl w-full sm:max-w-2xl lg:max-w-3xl"
    >

      {/* Badge */}
      <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-white
                      rounded-full flex items-center w-fit gap-2 mb-2 mt-5 text-xs sm:text-sm md:text-base">
                    <img src={info} className='w-8 h-8 text-lime-400' />
        {animatedSlide.badge}
      </div>

      {/* Title */}
      <h1 className="text-2xl sm:text-6xl md:text-6xl lg:text-6xl font-bold mb-4 leading-tight">
        {animatedSlide.title}
      </h1>

      {/* Subtitle */}
      <p className="text-gray-200 mb-2 text-sm sm:text-base md:text-lg lg:text-xl
       max-w-lg sm:max-w-xl mb-3">
        {animatedSlide.subtitle}
      </p>

      {/* Button */}
      <button className="bg-lime-400 text-black px-5 py-2 sm:px-7 sm:py-3 rounded-full mb-8
       text-sm sm:text-base md:text-lg font-semibold flex items-center gap-2 hover:bg-white transition">
        Explore More →
      </button>
</motion.div>
</AnimatePresence>
      {/* Slider Controls */}
      {/* <div className="absolute bottom-20 left-[25px] flex space-x-4 z-[999]">
        <button
          onClick={handlePrev}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border
           border-white flex items-center justify-center hover:bg-lime hover:text-black transition"
        >
          ←
        </button>

        <button
          onClick={handleNext}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white flex items-center 
          justify-center hover:bg-lime hover:text-black transition"
        >
          →
        </button>
      </div> */}

    
  
</div>
    </section>
      {/* Bottom Feature Boxes */}
{/* <div className="absolute bottom-0 w-full px-4 sm:px-10 sm:mt-40
        flex flex-col sm:flex-row justify-end gap-4 sm:gap-8 z-20"> */}
{/* <div
  className="
    w-full px-4 sm:px-10 
    md:px-8 md:flex-row md:justify-end md:gap-5 md:mt-0  
    flex flex-col sm:flex-row justify-center sm:justify-end 
    gap-4 sm:gap-8 
    z-20

    sm:absolute sm:bottom-4
    relative mt-8 sm:mt-0
  "
> */}

<div

  className="
  w-full
  px-4 sm:px-5 md:px-0

  flex flex-col sm:flex-row
  justify-end

  gap-4 sm:gap-8

  relative
  lg:absolute lg:bottom-0 lg:right-0

  mt-8 sm:mt-4 md:mt-5 lg:mt-8
  mb-4 md:mb-5 lg:mb-0
md:right-[10px]
  z-20
"

>
<div className=' p-3 rounded-t-xl flex flex-col gap-3 sm:flex-row'>
{/* <div className="bg-bg border-4 border-red-500 p-3 rounded-t-xl"> */}

  {/* Proven Record */}
  <div className="bg-gray-200/40 backdrop-blur-xl sm:bg-black-900/40 sm:backdrop-blur-xl  w-full sm:w-80 
            p-4 sm:p-6 rounded-xl border border-gray-700 shadow-xl sm:neon-hover
            neon-hover">
             <div className='gap-3 flex'> 
              <div className='col-3 px-2'>
                <img src={like} className="w-35 h-15 text-black rounded-full hover:rotate-12
                transition-all duration-500 hover:rotate-[360deg] hover:shadow-[0_0_15px_#c7ff3d]"/></div>
              <div className='col-5'><h3 className="text-lg sm:text-xl font-bold flex 
              items-center gap-2 text">
      Proven Record
    </h3>
    <p className="text mt-2 text-sm sm:text-base">
      With a portfolio of successful projects and satisfied clients.
    </p></div>
    </div>
            
  </div>

  {/* Tailored Solutions */}

<div className="bg-gray-200/40 backdrop-blur-xl w-full sm:w-80
            p-4 sm:p-6 rounded-xl border border-gray-700 shadow-xl neon-hover">
             <div className='row flex'> 
              <div className='col-3 px-2'>
                <img src={bulb} className="w-35 h-15  text-black rounded-full hover:rotate-12
                transition-all duration-500 hover:rotate-[360deg] hover:shadow-[0_0_15px_#c7ff3d]"/></div>
              <div className='col-5'><h3 className="text-lg sm:text-xl font-bold flex
               items-center gap-2 text">
     Tailored Solutions
    </h3>
    <p className="text mt-2 text-sm sm:text-base">
      Our services are customized to meet your business needs.
    </p></div>
    </div>
            
  </div>
  </div>
</div>
    </>
  )
}

export default Slider
