import React from 'react'
import Navbar from '../shared/Navbarcommon'  
import Breadcrumbs from '../shared/Breadcrumbs';
import Footer from '../shared/Footer.jsx';
import brand from '../../assets/images/icons/brand.gif';
import signpost from '../../assets/images/icons/signpost.gif'; 
import strategic from '../../assets/images/icons/strategicplanning.gif';
import branding from '../../assets/images/branding.png';
import hrsolutions from '../../assets/images/hrsolutions.jpg'
import recruitment from '../../assets/images/recruitment.jpg';
import executive from '../../assets/images/executive.jpg';
import rpo  from '../../assets/images/rpo.jpg';
import compliance from '../../assets/images/compliance.jpg';
import contract from '../../assets/images/icons/contract.gif';
import outsourcing from '../../assets/images/icons/outsourcing.gif';
import process from '../../assets/images/icons/process.gif';
import audit from '../../assets/images/icons/audit.gif';
import target from '../../assets/images/icons/target.gif';
import './Blogs.css';
const HrSolution = () => {
  return (
   <> 
       <div className='fixed top-0 w-full z-50'>
   <Navbar/></div>
      {/* <!-- Hero Section --> */}
  <section className="relative bg-cover text-white bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
 </div>
    

    <div className="relative container mx-auto px-6 text-center">
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Hr Solution</h1>
      {/* <!-- Breadcrumb --> */}
     <Breadcrumbs/>
    </div>
  </section>
    
<section className='mx-2 mt-5 py-5'>
      <div className='bg-cover bg-center flex flex-col text-center items-center justify-center px-5 relative'>
            {/* <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-lime-400 pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             
              [ Business ]
            </div> */}
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Unlocking Human Potential Through Tailored HR Solutions.</h1>
          </div>


<div className='bg-cover bg-center flex flex-col text-center items-center justify-center px-5 relative'>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             
             What Do We Serve ?
            </div>
            <h1 className='text-2xl sm:text-2xl w-250 pb-4 text-text mt-2 mb-7 font-bold mb-4 landing-snug '>
            HR solutions play a pivotal role in shaping modern workplaces, providing comprehensive and strategic 
            support to organizations in managing their human resources effectively.</h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 text-text md:grid-cols-2 p-5 lg:grid-cols-3 place-items-center mx-5 gap-8">

  <div className="flex items-center w-80 gap-4">
    <img src={contract} alt="Contract Staffing" className="w-15 h-15 border-lime-400 border p-2 border-dashed rounded-full" />
    <h3 className="text-lg">Contract Staffing</h3>
  </div>

  <div className="flex items-center w-80 gap-4">
    <img src={outsourcing} alt="Recruitment Process Outsourcing" className="w-15 h-15 border-lime-400 border p-2 border-dashed rounded-full" />
    <h3 className="text-lg">Recruitment Process Outsourcing</h3>
  </div>

  <div className="flex items-center w-80 gap-4">
    <img src={process} alt="Recruitment" className="w-15 h-15 border-lime-400 border p-2 border-dashed rounded-full" />
    <h3 className="text-lg">Recruitment</h3>
  </div>

  <div className="flex items-center w-80 gap-4">
    <img src={audit} alt="Compliance Management" className="w-15 h-15 border-lime-400 border 
    p-2 border-dashed rounded-full" />
    <h3 className="text-lg">Compliance Management</h3>
  </div>

  <div className="flex items-center w-80 gap-4">
    <img src={target} alt="Executive Search" className="w-15 h-15 border-lime-400 border p-2 border-dashed rounded-full" />
    <h3 className="text-lg">Executive Search</h3>
  </div>

 

</div>

<div className='bg-cover bg-center flex flex-col text-center items-center justify-center px-5 relative'>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             How We Do It?
              
            </div>
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Elevating teams through our tailored HR excellence.</h1>
          </div>

 <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={hrsolutions} className='w-200 h-90 rounded-xl shadow-md' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>Contract Staffing</h2>
                            <p className='text-start text-lg mt-5'>Amid the ever-changing IT landscape, contract staffing, also termed as temporary or contingent staffing, stands as a sought-after workforce solution. It involves securing skilled IT professionals for precise periods, tailored to project needs or short-term talent requirements. Our IT-focused contract staffing approach embodies the agility demanded by modern tech enterprises, ensuring your team stays responsive in a dynamic industry.</p>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>Recruitment</h2>
                            <p className='text-start text-lg mt-5'>Explore our dynamic IT Recruitment Process Outsourcing (RPO), partnering with expert externals to enhance your hiring. They seamlessly integrate into your HR, securing top-tier tech talent. As a team extension, we enhance selection through technology and insights. Elevate your IT hiring with our bespoke RPO services, gaining a competitive edge in retaining premier tech professionals.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={recruitment} className='w-200 h-90 rounded-xl shadow-md' alt=""/>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={executive} className='w-200 h-90 rounded-xl shadow-md' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>Executive Search</h2>
                            <p className='text-start text-lg mt-5'>In our IT realm, executive search, also known as "headhunting," is a specialized strategy. It precisely identifies and attracts top-tier candidates for senior IT roles, leveraging their expertise and leadership. Unlike standard recruitment, it delves deeper, tapping exclusive networks to secure IT trailblazers shaping our tech-driven future.</p>
</div>
  </div>



  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>Recruitment Process Outsourcing</h2>
                            <p className='text-start text-lg mt-5'>Recruitment Process Outsourcing (RPO), a dynamic solution we offer, involves collaborating with dedicated external experts to streamline and enhance your IT hiring procedures. These specialists seamlessly integrate into your HR operations, utilizing their prowess in sourcing, assessing, and securing exceptional IT talent. As an extension of your team, we harness technology and data-driven insights to optimize the selection process. With our IT-specific RPO services, your organization gains the edge in attracting and retaining top-tier technology professionals.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={rpo}  className='w-200 h-90 rounded-xl shadow-md' alt=""/>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={compliance}  className='w-200 h-90 rounded-xl shadow-md' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>Compliance Management</h2>
                            <p className='text-start text-lg mt-5'>Compliance management is a vital aspect of our IT framework, ensuring adherence to laws, regulations, industry benchmarks, and internal protocols. It involves creating, executing, and overseeing systems to maintain ethical standards in our operations. Our meticulous strategies protect our technological pursuits and underscore our commitment to top-tier IT standards.</p>
</div>
  </div>

{/* <div className='flex flex-col md:flex-row gap-6 mx-5 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-white p-4'>
<h2 className='text-start text-5xl mt-5 font-semibold mb-4'>S.E.O</h2>
                            <p className='text-start text-lg mt-5'>Amplify your IT presence with our specialized SEO strategies. We intricately optimize your online content to secure top rankings on search engines, ensuring your IT solutions stand out in the digital arena. Our SEO expertise drives organic traffic, connecting your offerings with the right tech-driven audience and fostering lasting online visibility.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col shadow'>
<img src={seoFile}  className='w-120 h-90 rounded-xl' alt=""/>
</div>
  </div> */}

  </section>
<Footer/>
  </>

  )
}

export default HrSolution
