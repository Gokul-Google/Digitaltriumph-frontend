import React from 'react'
import Navbar from '../shared/Navbarcommon';
import Breadcrumbs from '../shared/Breadcrumbs';
import Footer from '../shared/Footer.jsx';
import './team.css'
import {InternationalSlider} from '../shared/BrandSlider';
import team1 from '../../assets/images/team-1.webp';
import team2 from '../../assets/images/team-2.webp';
import team3 from '../../assets/images/team-3.webp';
import team4 from '../../assets/images/team-4.webp';
import team5 from '../../assets/images/team-5.webp';
import team6 from '../../assets/images/team-6.webp';
import team7 from '../../assets/images/team-7.webp';
import team8 from '../../assets/images/team-8.webp';
const Team = () => {
  return (
    <>
    {/* <div  className="max-h-screen bg-gray-900 mx-0 text-white"> */}
      {/* <!-- Hero Section --> */}
  <section className="relative bg-cover bg-center text-white rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
   <Navbar/></div>
    {/* <!-- Wave Background (SVG) --> */}
    {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

    <div className="relative container mx-auto px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Team</h1>
      {/* <!-- Breadcrumb --> */}
     <Breadcrumbs/>
    </div>
  </section>
  <section className='mt-5 mx-3 py-10'>
<div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
            <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-lime-400 pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
              {/* <Lightbulb className='text-lime-400' /> */}
              [ Our Team ]
            </div>
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full pb-4 text-white mt-2 mb-7 font-bold landing-snug'>
              Our Team turns ideas into reality, unlocking the full potential of the digital frontier.</h1>
          </div>
  
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-4 mt-5 mb-8">

  {/* Team Member Card */}
  {[
    { img: team1, name: "Eade Marren", role: "Chief Executive" },
    { img: team2, name: "Savannah Ngueen", role: "Operations Head" },
    { img: team3, name: "Cameron William", role: "Marketing Lead" },
    { img: team4, name: "Eade Marren", role: "Chief Executive" },
    { img: team5, name: "Savannah Ngueen", role: "Operations Head" },
    { img: team6, name: "Cameron William", role: "Marketing Lead" },
    { img: team7, name: "Eade Marren", role: "Chief Executive" },
    { img: team8, name: "Olivia Fox", role: "Business Director" },
  ].map((member, index) => (
    <div key={index} className="relative w-full h-full bg-black/40 hover:animate-pulse rounded-xl flex flex-col items-center text-white group overflow-hidden">
      <img
        src={member.img}
        alt={member.name}
        className="w-full sm:w-72 md:w-80 h-72 md:h-80 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
      />
      <div className="mt-4 text-center">
        <div className="text-2xl font-bold">{member.name}</div>
        <div className="text-sm text-gray-300">{member.role}</div>
      </div>
    </div>
  ))}

</div>


  </section>
    
    <InternationalSlider/>
    <Footer/>
    </>
  )
}

export default Team
