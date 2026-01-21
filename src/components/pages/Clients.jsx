import React from 'react'
import Navbar from '../shared/Navbarcommon'
import Breadcrumbs from '../shared/Breadcrumbs';
import info from '../../assets/images/icons/info.gif';
import technology from '../../assets/images/icons/technology.gif';
import automobile from '../../assets/images/icons/automobile.gif';
import insurance from '../../assets/images/icons/insurance.gif';
import helthcare from '../../assets/images/icons/helthcare.gif';
import engineering from '../../assets/images/icons/engineering.gif';
import logistics from '../../assets/images/icons/logistics.gif';
import finance from '../../assets/images/icons/finance.gif';
import entertainment from '../../assets/images/icons/entertainment.gif';
import retail from '../../assets/images/icons/retail.gif';
import construction from '../../assets/images/icons/construction.gif';
import Footer from '../shared/Footer.jsx';
import usecount from '../shared/usecount.jsx';
import {DomesticSlider, InternationalSlider} from '../shared/BrandSlider';

const Clients = () => {
  const count1 = usecount(0, 225, 800, 20, true); //50K
  return (
<>
  <section className="relative text-white bg-cover bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
   <Navbar/></div>
    {/* <!-- Wave Background (SVG) --> */}
    {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

    <div className="relative container mx-auto px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Clients</h1>
      {/* <!-- Breadcrumb --> */}
     <Breadcrumbs/>
    </div>
  </section>
    <section className='mt-0 mx-3 py-5'>

      <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
                  <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                        rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
                    <img src={info} className='w-10 h-10 text-lime-400' />
                     [ Our Clients ]
                  </div>
                <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full
                 pb-1 text-text mt-2 mb-0 font-bold landing-snug'>
                  We make happy clients by interconnecting technology with business & art.
      </h1>
                </div>

                
 

  </section>
<InternationalSlider/>
<section>
   <div className="relative w-full h-full p-2 pt-2 text-text bg-bg flex flex-col
    items-center justify-center
    text-center
    backface-hidden">
  
        {/* <div className="relative w-20 h-20 rounded-full bg-black text-lime-400
               flex items-center justify-center
               transition-colors duration-300
               group hover:bg-lime-400 hover:text-black">
          <FaRegHandshake className='w-12 h-12 absolute inset-0 m-auto
                 transition-opacity duration-300
                 opacity-0 group-hover:opacity-100' />
          <img src={agreement} alt="" className='w-18 h-18 absolute inset-0 m-auto
                 transition-opacity duration-300
                 opacity-100 group-hover:opacity-0' />
        </div> */}
  <div className='text-4xl max-w-full'>
       Happy clients with
        </div>
        <div className='text-3xl pb-3 mt-3 font-bold'><span className='text-5xl'>{count1}</span>+</div>
  
        <div className='text-4xl max-w-full'>
       successful projects
        </div>
      </div>
  
</section>
    <DomesticSlider/>

    <section>
<div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
                  <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                        rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
                    <img src={info} className='w-10 h-10 text-lime-400' />
                      Expertise 
                  </div>
                <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
                  Domains we have worked for.
      </h1>
                </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 justify-items-center p-5 mx-5">

  {[
    { img: technology, title: "IT" },
    { img: automobile, title: "Automobile" },
    { img: insurance, title: "Insurance" },
    { img: helthcare, title: "Healthcare" },
    { img: engineering, title: "Engineering" },
    { img: logistics, title: "Logistics" },
    { img: finance, title: "Finance" },
    { img: entertainment, title: "Entertainment" },
    { img: retail, title: "Retail" },
    { img: construction, title: "Construction" },
  ].map((item, index) => (
    <div key={index} className="flex flex-col sm:flex-row items-center justify-center gap-4 text-text">
      <img 
        src={item.img} 
        alt={item.title} 
        className="w-18 h-18 sm:w-20 sm:h-20  p-2 rounded-full object-cover"
      />
      <h3 className="text-3xl sm:text-2xl font-semibold text-center sm:text-left mt-2 sm:mt-0">{item.title}</h3>
    </div>
  ))}

</div>
    </section>
    <Footer/>
    </>
  )
}

export default Clients
