import React,{useState} from 'react'

import Breadcrumbs from '../shared/Breadcrumbs';
import Navbar from '../shared/Navbarcommon';
import Footer from '../shared/Footer.jsx';
import {Lightbulb} from 'lucide-react';
import adithyagrp  from '../../assets/images/adithyagrp.jpg';
import anicut from '../../assets/images/anicut.jpg';
import igproperty from '../../assets/images/igproperty.jpg';
import krishpar from '../../assets/images/krishpar.jpg';
import lbdesign from '../../assets/images/lbdesign.jpg';
import media from '../../assets/images/media.jpg';
import menlyhome from '../../assets/images/menlyhome.jpg';
import psaindia from '../../assets/images/psaindia.jpg';
import saidigital from '../../assets/images/saidigital.jpg';
import solarsys from '../../assets/images/solarsys.jpg';
import sprycoat from '../../assets/images/sprycoat.jpg';
import srmachennai from '../../assets/images/srmachennai.jpg';
import stegen from '../../assets/images/stegen.jpg';
import syngryhive from '../../assets/images/syngryhive.jpg';
import yamaha from '../../assets/images/yamaha.jpg';
import { WebApplication } from './ClientSlide';
import { DomesticSlider, InternationalSlider } from '../shared/BrandSlider.jsx';
import {WebSlide, LogSlide, HrSlide, PrSlide, CarSlide, MenSlide, MedSlide} from '../shared/SliderGroup.jsx';

import './Portfolio.css';
import { div } from 'framer-motion/client';

const Protfolio = () => {

  const [activetab, setActivetab] = useState("application");

  const projects = [
    {
id: 1,
img: anicut,
title: "ANICUT",
desc: "Anicut helps Medical Billing Companies scale and profit. Expert billing with tech-driven precision. Based in Michigan, excelling in coding and revenue cycle management for U.S. firms.",
    },
    {
id: 2,
img: sprycoat,
title: "SPRY COAT",
desc: "Spry Coat Private Limited embodies a fusion of quality and engineering, addressing contemporary industry surface coating needs. Their commitment lies in offering budget-friendly, environmentally conscious solutions tailored to fulfill customer demands.",
    },
    {
id: 3,
img: syngryhive,
title: "SYNERGY HIVE",
desc: "Synergy Hive pioneers digital marketing with tailored strategies in SEO, PPC, and social media. They enhance brand visibility, fostering lasting growth in the dynamic digital landscape. Elevate your brand's online presence with Synergy Hive.",
    },
    {
id: 4,
img: menlyhome,
title: "MENLY",
desc: "Where Style Meets Substance. Explore a curated range of men's fashion essentials that blend trendiness with comfort. Elevate your wardrobe with confidence at Menly.",
    },
    {
id: 5,
img: media,
title: "WALTERS YAMAHA",
desc: "Walters Yamaha stands as an authorized dealership for India Yamaha Motors Private Limited, offering a comprehensive 3S experience encompassing Sales, Service, and Spares. Renowned as one of Tamil Nadu's leading Yamaha dealerships, Walters Yamaha proudly operates six flagship outlets strategically situated across Chennai's prime destinations.",
    },
    {
id: 6,
img: psaindia,
title: "PSA",
desc: "PSA International excels as a top port group, spanning 160 locations globally. They offer world-class port services, innovate cargo solutions, and collaborate for an Internet of Logistics, fostering seamless supply chains.",
    },
    {
id: 7,
img: saidigital,
title: "SAI DIGITAL",
desc: "Sai Digital drives CX-focused business transformation, leveraging design thinking and solution architecture for scalability. Their global presence supports brands across industries with operational efficiencies, spanning Vietnam to Japan",
    },
    {
id: 8,
img: media,
title: "RLE INTERNATIONAL GROUP",
desc: "The RLE INTERNATIONAL Group stands among global leaders, offering development, tech, and consultation to engineering sectors. Their 2,300 employees drive innovation, shaping the company's future",
    },
    {
id: 9,
img: solarsys,
title: "SOLARSYS INNOVATIONS",
desc: "SolarSys Innovations stands as a leading software firm, aiding businesses' digital evolution for enhanced engagement. With tailored solutions, they foster global growth through creative design and development, epitomizing ownership and focused leadership",
    },
    {
id: 10,
img: krishpar,
title: "KRISHPAR",
desc: " An embodiment of experience and innovation, offering integrated HR solutions. Elevate growth with tailored executive sourcing, recruitment, payroll, and compliance services. Krishpar propels you to new horizons with unwavering support.",
    },
    {
id: 11,
img: stegen,
title: "STEIGEN SYNERGY",
desc: "STEIGEN SYNERGY IT PVT LTD in India empowers startups with end-to-end technology solutions. From ideation to execution, they transform innovative concepts into sustainable solutions within budgets, leveraging their expertise and resources. With proven software development, they guide startups to success by overcoming challenges and delivering impactful solutions.",
    },
    {
id: 12,
img: srmachennai,
title: "SRMA",
desc: "SRMA, established in 2007, empowers surplus manufacturers and traders in Chennai. Guiding through economic shifts, it supports businesses with VAT, GST, and currency-related challenges, serving as a reliable mentor in evolving market dynamics.",
    },
    {
id: 13,
img: lbdesign,
title: "LAKSHMANAN BOJARAJAN",
desc: "Lakshmanan Bojarajan's portfolio elevates fashion's role in self-expression, spanning age, size, and gender. With practical tips and color insights, he revitalizes wardrobes, nurturing confidence and distinct style. His mission is empowering others with standout outfits that exude personal confidence and flair.",
    },
    {
id: 14,
img: adithyagrp,
title: "ADITHYA GROUPS OF CONSTRUCTION",
desc: "Trusted for high-quality residential projects. Expert team delivers tailored house construction services. From meticulous planning to open communication, they turn dreams into reality with craftsmanship and precision.",
    },
    {
id: 15,
img: igproperty,
title: "IG PROPERTY",
desc: " Luxe villas, diverse properties, lavish living. Trusted for seamless real estate deals. Experts in commercial and residential, personalized service. Leaders in rentals, optimal spaces, investments.",
    },
//     {
// id: 16,
// img: srimorors,
// title: "ANICUT",
// desc: "Medical Billing Company. Expert billing with tech-driven precision.",
//     },

  ]
  return (
    <div  className="  mx-0">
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
      <h1 className="text-5xl md:text-6xl text-white font-bold mb-4">Portfolio</h1>
      {/* <!-- Breadcrumb --> */}
     <Breadcrumbs/>
    </div>
  </section>

{/* ----Portfolio----- */}
<section className='mx-2 mt-5 py-4'>

 <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
              {/* <Lightbulb className='text-lime-400' /> */}
              [ Portfolio ]
            </div>
          <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-4xl w-full md:w-[70%] sm:w-[80%]
             pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
             Transforming Ideas into Innovative Solutions: <br/> Your Trusted Partner in IT Excellence.
</h1>
          </div>
          <div className='mb-2 mx-10 gap-10  grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3'>

  <div className='relative group w-full' onClick={()=>setActivetab("application")}>
  <div className={`p-1 rounded-xl 
    ${activetab === "application" ? "text-text bg-lime-400": "text-text bg-black/40"} `}>
   <div className='p-4  rounded-xl inset-0 w-full h-full text-white bg-black
                    flex flex-col items-center'>Web Application</div>
  </div>
  </div>
  <div className='relative group w-full' onClick={()=>setActivetab("mobile")}>
 <div className={`p-1 rounded-xl 
    ${activetab === "mobile" ? "text-text bg-lime-400": "text-text bg-black/40"} `}>
   <div className='p-4 rounded-xl inset-0 w-full h-full text-white bg-black
                    flex flex-col items-center'>Mobile Application</div>
  </div>
</div>
<div className={`relative group w-full`} onClick={()=>setActivetab("website")}>
  <div className={`p-1 rounded-xl 
    ${activetab === "website" ? "text-black bg-lime-400": "text-white bg-black/40"} `}>
  <div className='p-4 rounded-xl inset-0 w-full h-full text-white bg-black
                    flex flex-col items-center'>Website</div>
  </div>
  </div>
          </div>

          <p className='flex mx-10 mt-8 text-text text-xl'>
            Welcome to Digital Triumph, a leading IT company that specializes in providing
             cutting-edge solutions for websites, e-commerce sites, custom ERP, and CRM applications.
              With a team of skilled professionals and a passion for innovation, we strive to deliver
               high-quality products and services that cater to our clients' unique business needs. Our
                portfolio showcases some of the remarkable projects we have successfully delivered,
             reflecting our commitment to excellence and customer satisfaction.
          </p>

{activetab === "website" && (

<div className='w-full min-h-screen flex items-center mb-20 justify-center py-20'>
  <div className='portfolio-grid grid md:grid-cols-3 gap-10 px-5 max-w-7xl mx-auto'>
    {projects.map((item)=>(
      <div key={item.id}
      className='relative group overflow-hidden cursor-pointer transition-all duration-500'>
<img src={item.img} alt={item.title} 
className='w-full h-[420px] object-cover rounded-xl shadow-xl group-hover:scale-[1.10]
 transition-all duration-700'/>
      <div className='absolute overflow-hidden inset-0 bg-black/60 opacity-0 group-hover:opacity-100 
            transition-all duration-500 rounded-xl flex flex-col justify-center px-6'>
              <h2 className='text-white text-2xl font-bold mb-3 tracking-wide'>
                {item.title}
              </h2>
              <p className='text-gray-200 text-sm leading-relaxed'>
                {item.desc}
              </p>
            </div>
      </div>
    ))}
     </div>
</div>
)}
<div className='bg-black/10 mx-5 mt-8 mb-5 shadow-md rounded-xl '>
{activetab === "application" && (
 <>
 <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<WebSlide/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-4xl mt-4 font-semibold mb-4'>DESIGN INFINITY </h2>
                            <p className='text-start text-lg mt-5'>Design Infinity stands as a prominent architecture and interiors company based in Chennai. Our team has successfully crafted a tailored web application that serves the purpose of overseeing and facilitating updates for their ongoing projects. This intuitive platform empowers them to effortlessly access project details, perform updates, and maintain a comprehensive overview of their project's progress.</p>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-30'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-4xl mt-4 font-semibold mb-4'>LOGISTICS SOFTWARE </h2>
                            <p className='text-start text-lg mt-5'>DT ExIm stands as a web application designed for customs agents, facilitating effortless management of clearing, forwarding, and comprehensive customs paperwork. This platform ensures convenience by allowing access from any location and at any time, streamlining the customs documentation process effectively.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col shadow'>
<LogSlide/>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<HrSlide/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-4xl mt-4 font-semibold mb-4'>HR PORTAL</h2>
                            <p className='text-start text-lg mt-5'>EMPLOI automates resume parsing, extracting key details for recruiters. It simplifies job posting distribution and centralizes candidate data. This tool tracks progress and aids communication, while providing insights through analytics. EMPLOI ensures streamlined recruitment with data protection compliance.</p>
</div>
  </div>
  </>
)}
</div>
<div className='bg-black/10 mx-5 mt-8 mb-5 rounded-xl '>
{activetab === "mobile" && (
  <>
    {/* PRIDEGEN */}
    <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-20 py-10 mx-4 sm:mx-10">
      <div className="w-full md:w-1/2 flex justify-center bg-transparent rounded-lg p-5">
        <PrSlide />
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center bg-transparent rounded-lg text-text p-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">PRIDEGEN</h2>
        <p className="text-base sm:text-lg md:text-lg mt-4">
          PrideGen is a mobile application for the LGBTQ+ community to connect, thrive, and empower identities.
        </p>
      </div>
    </div>

    {/* CARS AND LOANS */}
    <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-20 py-10 mx-4 sm:mx-10">
      <div className="w-full md:w-1/2 flex flex-col justify-center bg-transparent rounded-lg text-text p-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">CARS AND LOANS</h2>
        <p className="text-base sm:text-lg md:text-lg mt-4">
          Cars and Loans is a mobile app for hassle-free third-party car insurance, simplifying the process and ensuring your vehicle is protected.
        </p>
      </div>
      <div className="w-full md:w-1/2 flex justify-center bg-transparent rounded-lg p-5">
        <CarSlide />
      </div>
    </div>

    {/* MENLY CLOTHING */}
    <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-20 py-10 mx-4 sm:mx-10">
      <div className="w-full md:w-1/2 flex justify-center bg-transparent rounded-lg p-5">
        <MenSlide />
      </div>
      <div className="w-full md:w-1/2 flex flex-col justify-center bg-transparent rounded-lg text-text p-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">MENLY CLOTHING</h2>
        <p className="text-base sm:text-lg md:text-lg mt-4">
          Menly is a mobile app for men's clothing with a curated collection of trendy outfits and timeless essentials at your fingertips.
        </p>
      </div>
    </div>

    {/* Medleiz */}
    <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-20 py-10 mx-4 sm:mx-10">
      <div className="w-full md:w-1/2 flex flex-col justify-center bg-transparent rounded-lg text-text p-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4">Medleiz</h2>
        <p className="text-base sm:text-lg md:text-lg mt-4">
          Easily connect with top local professionals, book appointments, track history, and make secure payments—all in one app. Enjoy real-time updates, reviews, and personalized recommendations.
        </p>
      </div>
      <div className="w-full md:w-1/2 flex justify-center bg-transparent rounded-lg p-5">
        <MedSlide />
      </div>
    </div>
  </>
)}

</div>

</section>

 <Footer/>
    </div>
  )
}

export default Protfolio
