import React,{useState} from 'react'
import {Link} from 'react-router-dom'
import Navbar from '../shared/Navbarcommon'
import './Careers.css';
import Footer from '../shared/Footer.jsx';
import laptopcode from '../../assets/images/icons/laptop.gif'
import dedicatedServer from '../../assets/images/icons/dedicatedServer.gif';
import graphicsSoftware from '../../assets/images/icons/graphicsSoftware.gif';
import internet from '../../assets/images/icons/internet.gif'
import serverSecurity from '../../assets/images/icons/serverSecurity.gif'

import explore1 from '../../assets/images/explore1.jpg';
import explore2 from '../../assets/images/explore2.webp';
import explore3 from '../../assets/images/explore3.webp';
import explore4 from '../../assets/images/explore4.webp';
import explore5 from '../../assets/images/explore5.webp';
import { LuReceiptIndianRupee } from 'react-icons/lu';
import { TbCloudComputing, TbSettingsCode } from 'react-icons/tb';
import { LiaNetworkWiredSolid } from 'react-icons/lia';
import { SiDatabricks } from 'react-icons/si'
import Iconthrowable from './Iconthrowable.jsx';
import usecount from '../shared/usecount.jsx';
import Breadcrumbs from '../shared/Breadcrumbs';
import {DomesticSlider, InternationalSlider} from '../shared/BrandSlider';
const Careers = () => {
   const [activeTab, setActiveTab] = useState("manageit");
   const tabclass = (tab) => {
    return activeTab === tab ?
      "bg-lime-400 rounded-xl p-3 font-bold text-black " :
      ""
  }
  return (
    <>
      {/* <!-- Hero Section --> */}
  <section className="relative bg-cover text-white bg-center rounded-xl top-1 pt-[250px] 
  py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
   <Navbar/></div>
    {/* <!-- Wave Background (SVG) --> */}
    {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

    <div className="relative container mx-auto px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Careers</h1>
      {/* <!-- Breadcrumb --> */}
  <Breadcrumbs/>
    </div>
  </section>

  <section className='mt-5 mx-3 py-5'>
    <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
            {/* <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-lime-400 pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
               <Lightbulb className='text-lime-400' /> 
              [ careers ]
            </div> */}
            <h1 className='text-2xl sm:text-3xl md:text-3xl lg:text-3xl w-full md:w-[70%] sm:w-[80%]
             pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
             Want to be a part of our Team?
Join us in crafting IT solutions through web, mobile, and recruitment expertise.</h1>
          </div>
<div className="bg-cover bg-center flex flex-col text-start items-start justify-start mx-4 sm:mx-8 relative">

  <div className="px-4 py-2 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
   rounded-full flex items-center gap-2 mb-5 mt-8 text-md sm:text-md font-bold">
    WE ARE HIRING!!!
  </div>

  <h6 className="text-base sm:text-lg md:text-xl text-text leading-relaxed max-w-full sm:max-w-7xl mb-6">
    Please send us your resume to 
    <Link 
      className="text-lime-400 ml-1" 
      to={{ pathname: "mailto:hrchennai@digitaltriumph.in" }}
    >
      hrchennai@digitaltriumph.in
    </Link> 
     &nbsp;and we will get back if we have suitable openings for hiring. Thank you for your interest in advance.
  </h6>

</div>

  <div className="w-full">

  {/* Service Tabs */}
  {/* <div className="flex overflow-x-auto gap-3 text-text font-bold p-5 
                 rounded-xl bg-bg shadow-md scrollbar-hide"> */}

                 
<div className="relative rounded-xl overflow-hidden shadow">
  {/* Middle blur + top/bottom dark */}
  <div className="pointer-events-none absolute inset-0">
    {/* Top & bottom dark fade */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20"></div>

    {/* Middle blur only */}
    <div
      className="absolute inset-0 backdrop-blur-xl
      [mask-image:linear-gradient(to_bottom,transparent,black_40%,black_60%,transparent)]">
    </div>
  </div>
<div
    className="relative z-10 flex overflow-x-auto lg:overflow-visible gap-4 scrollbar-hide
    font-bold p-4 text-center"
  >

    {[
      { id: "manageit", label: "Managed IT Services" },
      { id: "cloud", label: "Cloud Computing" },
      { id: "development", label: "Software Development" },
      { id: "erp", label: "ERP Consulting" },
      
    ].map((tab, index) => (
      <div
        key={index}
        className={`flex items-center flex-1 min-w-[100px] justify-center gap-4  cursor-pointer 
          ${activeTab === tab.id ? "bg-lime-500 p-4 text-black rounded-lg" : ""}`}
        onClick={() => setActiveTab(tab.id)}
      >
        <div className="flex items-center gap-1">
          <div className={`${activeTab === tab.id ? "font-bold" : "invisible"}`}>{`0${index + 1}.`}</div>
          <div>{tab.label}</div>
        </div>
      </div>
    ))}
  </div>
  </div>

  {/* Tab Content */}
  <div className="mt-6 bg-black/3 shadow-md rounded-lg p-4">
    <div className="flex flex-col md:flex-row gap-6">
      {/* Text + Image */}
      {activeTab === "manageit" && (
        <>
          <div className="text-text w-full md:w-1/2 flex flex-col items-start p-5 rounded-lg bg-transparent">
            <img src={laptopcode} alt="" className="w-20 h-20 p-1 bg-lime-400 
            rounded-full mb-4 neon-hover" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">Comprehensive Managed IT Services for Business Efficiency</h2>
            <p className="text-base sm:text-lg">Managed IT Services provide businesses with proactive technology support, ensuring seamless operations.</p>
          </div>
          <div className="w-full md:w-1/2 bg-transparent rounded-lg p-4">
            <img src={explore1} alt="" className="w-full h-auto object-cover shadow-md rounded-lg" />
          </div>
        </>
      )}
      {activeTab === "cloud" && (
        <>
          <div className="text-text w-full md:w-1/2 flex flex-col items-start p-5 rounded-lg bg-transparent">
            <img src={dedicatedServer} alt="" className="w-20 h-20 p-1 bg-lime-400 shadow-md rounded-full mb-4 neon-hover" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">Cloud Computing Solutions for Modern Business</h2>
            <p className="text-base sm:text-lg">Cloud Computing ensures scalable, secure, and efficient operations for your business.</p>
          </div>
          <div className="w-full md:w-1/2 bg-transparent rounded-lg p-4">
            <img src={explore2} alt="" className="w-full h-auto object-cover shadow-md rounded-lg" />
          </div>
        </>
      )}
      {activeTab === "development" && (
        <>
          <div className="text-text w-full md:w-1/2 flex flex-col items-start p-5 rounded-lg bg-transparent">
            <img src={graphicsSoftware} alt="" className="w-20 h-20 p-1 bg-lime-400 rounded-full mb-4 neon-hover" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">Custom Software Development Services</h2>
            <p className="text-base sm:text-lg">We deliver software solutions tailored to your business requirements, ensuring optimal performance.</p>
          </div>
          <div className="w-full md:w-1/2 bg-transparent rounded-lg p-4">
            <img src={explore3} alt="" className="w-full h-auto object-cover shadow-md rounded-lg" />
          </div>
        </>
      )}
      {activeTab === "erp" && (
        <>
          <div className="text-text w-full md:w-1/2 flex flex-col items-start p-5 rounded-lg bg-transparent">
            <img src={internet} alt="" className="w-20 h-20 p-1 bg-lime-400 rounded-full mb-4 neon-hover" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">ERP Consulting</h2>
            <p className="text-base sm:text-lg">SAP, Service Now, Oracle, Consulting.</p>
          </div>
          <div className="w-full md:w-1/2 bg-transparent rounded-lg p-4">
            <img src={explore4} alt="" className="w-full h-auto object-cover shadow-md rounded-lg" />
          </div>
        </>
      )}
      {activeTab === "data" && (
        <>
          <div className="text-white w-full md:w-1/2 flex flex-col items-start p-5 rounded-lg shadow bg-transparent">
            <img src={serverSecurity} alt="" className="w-20 h-20 p-1 bg-lime-400 rounded-full mb-4 neon-hover" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">Data Backup and Security Solutions</h2>
            <p className="text-base sm:text-lg">Ensure business continuity with reliable data backup and protection services.</p>
          </div>
          <div className="w-full md:w-1/2 bg-transparent rounded-lg shadow p-4">
            <img src={explore5} alt="" className="w-full h-auto object-cover rounded-lg" />
          </div>
        </>
      )}
    </div>
  </div>
</div>


  </section>
 <Footer/>
    </>
  )
}

export default Careers
