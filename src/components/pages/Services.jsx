import React, {useState,useRef, useEffect} from 'react'
import Navbar from '../shared/Navbarcommon'
import './Services.css';
import Footer from '../shared/Footer.jsx';

import web from '../../assets/images/webDevelopment.jpg';
import mobile from '../../assets/images/mobileapps.jpg';
import cloud from '../../assets/images/cloudservice.jpg';
import crm from '../../assets/images/crmerp.webp';
import software from '../../assets/images/customesoftware.jpg';
import network from '../../assets/images/itnetwork.jpg';

import Breadcrumbs from '../shared/Breadcrumbs';
import {TechnologySlider} from '../shared/BrandSlider';
import info from '../../assets/images/icons/info.gif';
import { LuReceiptIndianRupee } from 'react-icons/lu';
import { FaLaptopCode, FaArrowRight } from "react-icons/fa";
import { MdDeveloperBoard } from "react-icons/md";
import {LiaNetworkWiredSolid} from  "react-icons/lia";
import {SiDatabricks} from "react-icons/si"
import { GrNetwork } from "react-icons/gr";
import { TbCloudComputing, TbDeviceMobileCode, TbSettingsCode,  } from "react-icons/tb";
import { Link } from 'react-router-dom';

// import Lottie from 'lottie-react';
// import cloudUpload from '../../assets/lottiejson/clouduploading.json';
// import webDevelopment from '../../assets/lottiejson/webdevelopment.json'


const Services = () => {

  const hasMountedRef = useRef(false);
  const shouldScrollRef = useRef(false);

const [activetab, setActivetab] = useState("web");
  
const tabclass = (tab) =>{
  return activetab == tab ?
  ""
  :""

}
const webRef = useRef(null);
const mobileRef = useRef(null);
const cloudRef = useRef(null);
const crmRef = useRef(null);
const softwareRef = useRef(null);
const networkRef = useRef(null);

const handleTabClick = (tab) => {
  shouldScrollRef.current = true;
  setActivetab(tab);
};
useEffect(() => {
  // ❌ Skip first render (page load / navbar navigation)
  if (!hasMountedRef.current) {
    hasMountedRef.current = true;
    return;
  }

  // ❌ Scroll ONLY if triggered by card click
  if (!shouldScrollRef.current) return;

  shouldScrollRef.current = false; // reset immediately

  const refs = {
    web: webRef,
    mobile: mobileRef,
    cloud: cloudRef,
    crm: crmRef,
    software: softwareRef,
    network: networkRef,
  };

  const target = refs[activetab]?.current;
  if (!target) return;

  const navbarOffset = 120; // fixed navbar height
  const y =
    target.getBoundingClientRect().top +
    window.pageYOffset -
    navbarOffset;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
}, [activetab]);


  return (
    <>
         {/* <div  className="max-h-screen bg-gray-900 mx-0 text-white"> */}
      {/* <!-- Hero Section --> */}
  <section className="relative bg-cover bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
   <Navbar/></div>
    {/* <!-- Wave Background (SVG) --> */}
    {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

    <div className="relative container mx-auto px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">IT Services</h1>
      {/* <!-- Breadcrumb --> */}
     
<Breadcrumbs/>

    </div>
  </section>
  <section className='mt-10 mx-2 mb-8'>
<div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
          <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
            {/* <Lightbulb className='text-lime-400' /> */}
            IT Services
          </div>
          <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-4xl w-full md:w-[70%] sm:w-[80%]
             pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Unlock the potential of technology with our comprehensive IT services.</h1>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
                items-stretch mx-3 sm:mx-6 lg:mx-8
                mt-8 gap-6 lg:gap-8'>
         {/* ------web development----- */}
          <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>

            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            01.
                          </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <FaLaptopCode className='w-10 h-10 text-lime-400' />
   {/* <Lottie animationData={webDevelopment}
        loop={true}
        className='w-10 h-10' /> */}
  </div>
            <h1 className='pt-3 mt-5 pb-1 font-bold text-2xl'>Web Application Development</h1>
            <p className=" mt-8">Unleash seamless digital experiences with our web application development prowess. Our expert IT team converts innovative.....</p>
         {/* SINGLE CLICK HANDLER */}
  <button
    onClick={() => handleTabClick("web")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
      bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab "
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "web" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div>
{/* ------cloud service and data management------- */}
  {/* <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>
            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            02.
                        </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <TbCloudComputing  className='w-10 h-10 text-lime-400' />
  {/* <Lottie animationData={cloudUpload}
        loop={true}
        className='w-10 h-10' /> */}
  {/* </div>
            <h1 className='pt-3 mt-5 pb-1 font-bold text-xl'>Cloud Services & Data Management</h1>
            <p className=" mt-8">Embark on a seamless digital path through our inclusive
               cloud services and data management solutions. Our IT specialists.....</p> */}
          {/* SINGLE CLICK HANDLER */}
  {/*<button
  onClick={() => handleTabClick("cloud")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
       bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab"
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "cloud" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div> */}
          {/* ------Mobile Applicetion Development------- */}
  <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>
            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            02.
                        </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <TbDeviceMobileCode   className='w-10 h-10 text-lime-400' />
  {/* <Lottie animationData={cloudUpload}
        loop={true}
        className='w-10 h-10' /> */}
  </div>
            <h1 className='pt-3 mt-5 mb-6 pb-1 font-bold text-xl'>Mobile Application Development {"    "}</h1>
            <p className=" mt-8">Embark on a transformative mobile app development journey with our expertise. Our IT specialists.....</p>
        {/* SINGLE CLICK HANDLER */}
  <button
    onClick={() => handleTabClick("mobile")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
     bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab"
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "mobile" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div>
           {/* ------CRM/ERP------- */}
  <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>
            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            03.
                        </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <TbSettingsCode   className='w-10 h-10 text-lime-400' />
  {/* <Lottie animationData={cloudUpload}
        loop={true}
        className='w-10 h-10' /> */}
  </div>
            <h1 className='pt-3 mt-5 pb-1 font-bold text-xl'>CRM / ERP Development</h1>
            <p className=" mt-8">Explore customized business solutions through our specialized CRM and ERP development. Our IT experts excel....</p>
      {/* SINGLE CLICK HANDLER */}
  <button
   onClick={() => handleTabClick("crm")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
       bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab"
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "crm" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div>
            {/* ------Custom Software Development------- */}
  <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>
            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            04.
                        </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <MdDeveloperBoard className='w-10 h-10 text-lime-400' />
  {/* <Lottie animationData={cloudUpload}
        loop={true}
        className='w-10 h-10' /> */}
  </div>
            <h1 className='pt-3 mt-5 pb-1 font-bold text-xl'>Custom Software Development</h1>
            <p className=" mt-8">Experience the potential of bespoke solutions through our custom software development services. Our skilled IT....</p>
       {/* SINGLE CLICK HANDLER */}
  <button
    onClick={() => handleTabClick("software")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
      bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab"
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "software" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div>
            {/* ------Network Infrastructure ------- */}
  {/* <div className='
    relative w-full
    min-h-[360px] sm:min-h-[380px]
    bg-bg shadow-md 
    p-5 sm:p-6 lg:p-8
    pt-8 sm:pt-10
    text-text
    rounded-xl
    flex flex-col
    justify-between
    group
     transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]
  '>
            <div className='absolute top-0 font-bold right-0 w-12 h-15 rounded-tr-xl items-center
            rounded-bl-md  bg-lime-400 group-hover:bg-black'>
              <div className="absolute top-3 right-5 flex-col
               transform translate-x-3 -translate-y-2
                     px-2 py-1 rounded-md flex items-center gap-1">
                          <span className='text-black font-bold group-hover:text-lime-400'>
                            06.
                        </span>
                          </div>
            </div>
            <div className='w-full flex-col items-start flex'>
<div className='p-5 bg-black rounded-full inline-flex'>
  <GrNetwork className='w-10 h-10 text-lime-400' /> */}
  {/* <Lottie animationData={cloudUpload}
        loop={true}
        className='w-10 h-10' /> */}
  {/* </div>
            <h1 className='pt-3 mt-5 pb-1 font-bold text-xl'>Network Infrastructure</h1>
            <p className=" mt-8">Designing, implementing, and maintaining secure and 
              high-performance network systems. to driven solution.....</p> */}
         {/* SINGLE CLICK HANDLER */}
  {/* <button
   onClick={() => handleTabClick("network")}
    className={`
      inline-flex items-center justify-center px-4 py-2 mt-5
       bg-gradient-to-r from-gray-700 to-transparent backdrop-blur-xl font-bold text-text rounded-full gap-2
      cursor-pointer transition-all
      ${activetab === "network"
        ? "active-tab"
        : "group-hover:bg-lime-10 group-hover:text-text"
      }
    `}
  >
    Learn more
    <FaArrowRight
      className={activetab === "network" ? "text-lime-400" : "text-white"}
    />
  </button>
          </div>
          </div> */}
        </div>

<div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
          <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                rounded-full flex items-center w-auto gap-2 mb-5 mt-10 text-2xl sm:text-xl">
            {/* <Lightbulb className='text-lime-400' /> */}
             How We Do It?
          </div>
         <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-4xl w-full md:w-[70%] sm:w-[80%]
             pb-4 text-text mt-2 mb-7 font-bold landing-snug'> 
             Empowering business growth through our strategic expertise.</h1>
        </div>

        <div className="mt-2 pb-8 bg-bg shadow-md  rounded-lg ">
                    <div className="flex flex-col md:flex-row
                items-center md:items-start
                gap-6 md:gap-10
                w-full">
                      {/* Example content, replace with dynamic tab content */}
                      {activetab === "web" && (
                        <>
        
                          <div ref={webRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <FaLaptopCode className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2 className='  mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>Web Application Development </h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>Unleash seamless digital experiences with our web application development prowess. Our expert IT team converts innovative concepts into functional dynamic applications, tailored to your specific requirements. Leveraging advanced tech and user-focused design, we optimize engagement,
                               efficiency, and business expansion, providing end-to-end solutions for your web presence.</p>
                          </div>
        
                          <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={web} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
                      {activetab === "cloud" && (
                        <>
                          <div  ref={cloudRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <TbCloudComputing className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2 className='  mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>Cloud Services & Data Management</h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>Embark on a seamless digital path through our inclusive cloud
                               services and data management solutions. Our IT specialists excel in designing secure and scalable 
                               cloud structures that enhance your operations. From data migration to analysis, we maximize data 
                               potential while ensuring accessibility and security. 
                              Elevate your business with our avant-garde cloud services and data management prowess.</p>
                          </div>
        
                          <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg  sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={cloud} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
                       {activetab === "crm" && (
                        <>
                          <div ref={crmRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <TbSettingsCode className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2  className='  mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>CRM / ERP Development </h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>Explore customized business solutions through our 
                              specialized CRM and ERP development. Our IT experts excel in creating seamless CRM and ERP
                               systems tailored to your operations. From refining customer interactions to optimizing internal processes,
                               our solutions drive growth and efficiency. Enhance your business with our exceptional CRM and ERP development services.</p>
                          </div>
        
                        <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={crm} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
                      {activetab === "software" && (
                        <>
                          <div ref={softwareRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <LiaNetworkWiredSolid className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2 className='  mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>Custom Software Development</h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>Experience the potential of bespoke solutions through our custom software development services. 
                              Our skilled IT experts excel in designing distinctive software tailored to your exact business requirements. By prioritizing 
                              innovation and accuracy, 
                              we develop applications that streamline operations, boost efficiency, and steer your company toward triumph.</p>
                          </div>
        
                          <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={software} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
                       {activetab === "network" && (
                        <>
                          <div ref={networkRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <GrNetwork className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2 className='mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>Network Infrastructure</h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>This technology enables businesses to scale efficiently, reduce costs, and enhance collaboration by providing on-demand access to powerful computing resources. One of the biggest advantages of cloud computing is flexibility and scalability.</p>
                          </div>
        
                          <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={network} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
                      {activetab === "mobile" && (
                        <>
                          <div ref={mobileRef} className=' text-text
    w-full md:w-1/2
    bg-transparent rounded-lg
    px-4 sm:px-6
    py-5
    flex flex-col
    items-center md:items-start
    text-center md:text-left'>
                            <div className='mb-4'>
                              <TbDeviceMobileCode className="bg-lime-400 p-3 sm:p-4 rounded-full text-black neon-hover
           w-20 h-20 sm:w-24 sm:h-24" />
                            </div>
                            <h2 className='mt-4
  font-semibold
  text-2xl sm:text-3xl lg:text-4xl
  leading-tight'>Mobile Application Development </h2>
                            <p className='mt-4
  text-sm sm:text-base lg:text-lg
  leading-relaxed
  max-w-xl'>Embark on a transformative mobile app development journey with our expertise. Our IT specialists shape imaginative concepts into tailored mobile apps, integrating advanced tech and user-centric design to enhance engagement and fuel growth. From inception to deployment and maintenance, we're your partners in leveraging mobile platforms for remarkable results.</p>
                          </div>
        
                          <div className='w-full md:w-1/2 p-2 bg-transparent rounded-lg sm:p-4 '>
                           <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
                            <img src={mobile} alt="" 
                            className="absolute inset-0 w-full h-full object-cover shadow-md rounded-lg" />
                          </div>
                          </div>
                        </>
                      )}
        
        
                    </div>
                  </div>
  </section>
    {/* </div> */}
 

    
             <TechnologySlider/>
             <Footer/>
    </>

  )
}

export default Services
