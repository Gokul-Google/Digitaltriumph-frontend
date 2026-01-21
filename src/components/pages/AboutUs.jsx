
import React from 'react';
import Navbar from '../shared/Navbarcommon';
import './aboutUs.css';
import {FaRegHandshake, FaThumbsUp, FaChartLine } from 'react-icons/fa';
import {HiOutlineLightBulb} from 'react-icons/hi';
import {HiOutlineRocketLaunch} from 'react-icons/hi2';
import Footer from '../shared/Footer.jsx';
import { GiTrophyCup } from "react-icons/gi";
import logo from '../../assets/images/logolight.png';
import info from '../../assets/images/icons/info.gif';
import usecount from '../shared/usecount.jsx';
import visionimg from '../../assets/images/h2-about-banner.webp';
import goal from '../../assets/images/goal.png';
import value from '../../assets/images/value.jpg';
import teamhand from '../../assets/images/teamhand.webp';
import reackrecord from '../../assets/images/trackrecord.jpg';
import technology from '../../assets/images/technology.jpg';
import tailor from '../../assets/images/tailors.png';
import support from '../../assets/images/support.jpg';
import evolution from '../../assets/images/icons/evolution.gif';
import agreement from '../../assets/images/icons/agreement.gif';
import trophy from '../../assets/images/icons/trophy.gif';
import rocket from '../../assets/images/icons/rocket.gif';


import Breadcrumbs from '../shared/Breadcrumbs';
import {DomesticSlider,InternationalSlider, TechnologySlider} from '../shared/BrandSlider';
import {ClientSlide} from './ClientSlide.jsx';
const AboutUs = () => {

  const count1 = usecount(0, 50, 800, 20, true); //10K
  const count2 = usecount(0,10, 800, 20, true); //10X
  const count3 = usecount(0,99,800,20,true); //99%
  const count4 = usecount(0,20,800,20,true);  //20+

  return (
    <>
    
    {/* <div className="max-h-screen bg-gray-900 mx-0 text-white"> */}
       <div className='fixed top-0 w-full z-50'>
   <Navbar/></div>
  {/* <!-- Hero Section --> */}
  <section id="about" className="relative w-full text-white bg-cover bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
   
    <div className="relative container mx-auto px-6 text-center">
   
      <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
      {/* <!-- Breadcrumb --> */}
      <Breadcrumbs/>
    </div>
  </section>
  
{/* </div> */}

  {/* <!-- Content Section --> */}
<section className="mt-10 mb-8 px-4 sm:px-6">
  {/* HEADER */}
  <div className="bg-cover bg-center flex flex-col text-center items-center justify-center relative">
    <div
      className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/80 font-bold shadow-md
      rounded-full flex items-center gap-2 mb-5 mt-8
      text-base sm:text-lg md:text-xl"
    >
      [ contact info ]
    </div>

    <h1
      className="text-2xl sm:text-3xl md:text-4xl font-bold
      max-w-4xl leading-snug mb-8"
    >
      Empowering Small and Medium Enterprises with Technology-Driven Solutions.
    </h1>
  </div>

  {/* CARDS GRID */}
  <div
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
    gap-6 lg:gap-8 max-w-7xl mx-auto"
  >

    {/* CARD */}
    {[
      {
        img: reackrecord,
        title: "Proven Track Record",
        text: "With a portfolio of successful projects and satisfied clients, we have a reputation.",
        icon: <FaThumbsUp className="w-8 h-8 text-black" />
      },
      {
        img: tailor,
        title: "Tailored Solutions",
        text: "Our services are customized to meet your unique business needs, ensuring solution.",
        icon: <HiOutlineLightBulb className="w-8 h-8 text-black" />
      },
      {
        img: support,
        title: "Support",
        text: "With a portfolio of successful projects and satisfied clients, we have a reputation.",
        icon: <FaRegHandshake className="w-8 h-8 text-black" />
      },
      {
        img: technology,
        title: "Future Technologies",
        text: "Stay ahead of the competition with AI, cloud computing, and automation solutions.",
        icon: <HiOutlineRocketLaunch className="w-8 h-8 text-black" />
      },
      
    ].map((card, i) => (
      <div key={i} className="group perspective w-full">
        <div
          className="relative w-full h-72 sm:h-80 md:h-96
          transition-transform duration-700 preserve-3d
          lg:group-hover:rotate-x-180"
        >

          {/* FRONT */}
          <div className="absolute inset-0 bg-black/40 rounded-xl
            backface-hidden">
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* BACK */}
          <div
            className="absolute inset-0 bg-black p-6 rounded-xl
            flex flex-col justify-center rotate-x-180 backface-hidden
            text-white"
          >
            <div className="bg-lime-400 p-4 rounded-full mb-4 w-fit">
              {card.icon}
            </div>

            <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">
              {card.title}
            </h3>

            <p className="text-sm sm:text-base max-w-xs">
              {card.text}
            </p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

{/* ------vision mission------ */}

<section className='mt-10 mb-8 mx-3'>
<div className='grid grid-cols-1 sm:grid-cols-2 gap-5 items-center'>
{/* ----left content----- */}
<div className='relative mt-8 w-full'>
  <img src={visionimg} alt="" className='h-auto rounded-xl' />
</div>
{/* ----right content---- */}
<div className='flex flex-col bg-black/1 p-4 rounded-tl-xl rounded-tr-xl pb-8 mt-10 gap-2' >
<div className=" py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
                rounded-full flex items-center w-[240px] gap-2 text-sm sm:text-base">
             <img src={info} className='w-10 h-10 text-lime-400' />  About Our Company
            </div>
            <h1 className='text-2xl sm:text-3xl font-bold leading-snug mb-1'>Providing Tailored
              IT Solution Ensuring Seamless Business Growth, Success.</h1>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 items-starts'>
                <div className='rounded-xl bg-bg shadow-md w-full h-45  items-center justify-center p-3'>                
                <img src={logo} alt="" className='w-69 h-35 mt-2' />
                </div>
                <div className='flex-col flex gap-4'>

  <div className="bg-bg shadow-md p-6 rounded-xl flex-1">
          <h3 className="text-xl text-lime-400 font-bold mb-2">Our Mission</h3>
          <p className="">
            Our mission as a team is to deliver exceptional technological expertise and support, enabling our 
            organization to thrive in a rapidly evolving digital world.
          </p>
        </div>

  <div className="bg-bg shadow-md p-6 rounded-xl flex-1">
          <h3 className="text-xl text-lime-400 font-bold mb-2">Our Vision</h3>
          <p className=" ">
            Our vision is to create a dynamic and cutting-edge technology ecosystem that embraces change,
             fosters innovation, and drives transformative solutions. 
          </p>
        
</div>
                </div>
              </div>

             
</div>

 <div className='lg:col-span-2 md:col-span-2 '>
  <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  bg-black/1 rounded-tl-xl
   rounded-bl-xl rounded-br-xl
  p-5 mt-0 -top-5 relative'>
            {/* --------Proven Track Record----- */}
                <div className="group relative w-full min-h-[260px] lg:min-h-[300px] 
                lg:border-r-2 lg:border-dashed border-gray-900">
  
  {/* 3D Flip Wrapper */}
  <div className="absolute inset-0 transition-all duration-700">

    {/* FRONT SIDE */}
    <div className="absolute inset-0 w-full h-full p-8 pt-10 text-text shadow-md 
    rounded-xl lg:rounded-tl-[1rem] lg:rounded-bl-[5rem]
                    flex flex-col items-start backface-hidden">

      <div className="relative w-20 h-20 rounded-full text-lime-400
             flex items-center justify-center
             transition-colors duration-300
             group hover:bg-lime-400 hover:text-black">
        <FaRegHandshake className='w-12 h-12 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-0 group-hover:opacity-100' />
        <img src={agreement} alt="" className='w-18 h-18 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-100 group-hover:opacity-0' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'><span className='text-5xl'>{count1}</span>+</div>

      <div className='text-lg font-semibold max-w-[220px]'>
     Engaged Customers
      </div>
    </div>

    {/* BACK SIDE */}
    {/* <div className="absolute inset-0 w-full h-full bg-black p-8 pt-10 text-white
                    flex flex-col items-start backface-hidden">

      <div className='font-bold p-2 rounded-full'>
        <FaRegHandshake className='w-15 h-15 text-lime-400' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'>10K+</div>

      <div className='text-lg max-w-[220px]'>
     Engaged Customers
      </div>
    </div> */}

  </div>
</div>
            {/* ---------Tailored Solutions------- */}
                <div className="group relative w-full min-h-[260px] lg:min-h-[300px]  lg:border-r-2 lg:border-gray-900 lg:border-dashed">
  
  {/* 3D Flip Wrapper */}
  <div className="absolute inset-0 transition-all duration-700 ">

    {/* FRONT SIDE */}
    <div className="absolute inset-0 w-full h-full p-8 pt-10 shadow-md rounded-xl lg:rounded-none
                    flex flex-col items-start backface-hidden">

      <div className="relative w-20 h-20 rounded-full text-lime-400
             flex items-center justify-center
             transition-colors duration-300
             group hover:bg-lime-400 hover:text-black">
        <GiTrophyCup className='w-12 h-12 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-0 group-hover:opacity-100' />
        <img src={trophy} alt="" className='w-18 h-18 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-100 group-hover:opacity-0' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'><span className='text-5xl'>{count3}</span>%</div>

      <div className='text-lg font-semibold max-w-[230px]'>
      Customer Success Stories
      </div>
    </div>

    {/* BACK SIDE */}
    {/* <div className="absolute inset-0 w-full h-full bg-black p-8 pt-10 text-white
                    flex flex-col items-start backface-hidden">

      <div className='font-bold bg-lime-400 p-6 rounded-full'>
        <GiTrophyCup  className='w-10 h-10 text-black' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'>99%</div>

      <div className='text-lg max-w-[220px]'>
     Customer Success Stories
      </div>
    </div> */}

  </div>

</div>


            {/* -------Future Technologies------- */}
               <div className="group relative w-full min-h-[260px] lg:min-h-[300px]   lg:border-r-2 lg:border-gray-900 lg:border-dashed">
  
  {/* 3D Flip Wrapper */}
  <div className="absolute inset-0 transition-all duration-700 ">

    {/* FRONT SIDE */}
    <div className="absolute w-full h-full bg-bg p-8 text-text shadow-md rounded-xl lg:rounded-none
                    flex flex-col items-start backface-hidden">

      <div className="relative w-20 h-20 rounded-full bg-bg text-lime-400
             flex items-center justify-center
             transition-colors duration-300
             group hover:bg-lime-400 hover:text-black">
        <HiOutlineRocketLaunch className='w-12 h-12 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-0 group-hover:opacity-100' />
        <img src={rocket} alt="" className='w-18 h-18 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-100 group-hover:opacity-0' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'><span className='text-5xl'>{count2}</span>x</div>

      <div className='text-lg font-semibold  max-w-[220px]'>
       More Faster Growth
      </div>
    </div>

    {/* BACK SIDE */}
    {/* <div className="absolute inset-0 w-full h-full bg-black p-8 pt-10 text-white
                    flex flex-col items-start backface-hidden">

      <div className='font-bold bg-lime-400 p-6 rounded-full'>
        <HiOutlineRocketLaunch className='w-10 h-10 text-black' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'>10x</div>

      <div className='text-lg max-w-[220px]'>
      More Faster Growth
      </div>
    </div> */}

  </div>
</div>
            {/* ------support-------- */}
           

            <div className="group relative w-full min-h-[260px] lg:min-h-[300px] ">
  
  {/* 3D Flip Wrapper */}
  <div className="absolute inset-0 transition-all duration-700">

    {/* FRONT SIDE */}
    <div className="absolute inset-0 w-full h-full p-8 pt-10  shadow-md
    rounded-xl lg:rounded-tr-[1rem] lg:rounded-br-[5rem]
                    flex flex-col items-start">
<div className="relative w-20 h-20 rounded-full text-lime-400
             flex items-center justify-center
             transition-colors duration-300
             group hover:bg-lime-400 hover:text-black">
        <FaChartLine  className='w-12 h-12 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-0 group-hover:opacity-100' />
        <img src={evolution} alt="" className='w-18 h-18 absolute inset-0 m-auto
               transition-opacity duration-300
               opacity-100 group-hover:opacity-0' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'><span className='text-5xl'>{count4}</span>+</div>

      <div className='text-lg font-semibold  max-w-[220px]'>
        Team of Professionals
      </div>
    </div>

    {/* BACK SIDE */}
    {/* <div className="absolute inset-0 w-full h-full bg-black p-8 pt-10 text-white
                    flex flex-col items-start ">

      <div className='font-bold bg-lime-400 p-6 rounded-full'>
        <FaRegHandshake className='w-10 h-10 text-black' />
      </div>

      <div className='text-3xl pb-3 mt-3 font-bold'>20+</div>

      <div className='text-lg max-w-[220px]'>
        Team of Professionals
      </div>
    </div> */}

  </div>
</div>

          </div>
          </div>


</div>
</section>

{/* <InternationalSlider/> */}

{/* -----client------- */}
<section className='mt-8 mx-3 py-4'>
  <ClientSlide/>
</section>


{/* <TechnologySlider/> */}
<Footer/>
</>
  )
}

export default AboutUs
