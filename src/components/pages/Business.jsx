import React from 'react'
import Navbar from '../shared/Navbarcommon'  
import Breadcrumbs from '../shared/Breadcrumbs';
import brand from '../../assets/images/icons/brand.gif';
import signpost from '../../assets/images/icons/signpost.gif'; 
import strategic from '../../assets/images/icons/strategicplanning.gif';
import branding from '../../assets/images/branding.png';
import bdGuideline from '../../assets/images/brandingGuidelines.jpg'
import bdName from '../../assets/images/BrandingName.png';
import strategy from '../../assets/images/strategy.webp';
import seoFile  from '../../assets/images/seofile.avif';
import digitalMarkating from '../../assets/images/digitalmarkating.avif';
import globalmarketing from '../../assets/images/icons/globalmarketing.gif';
import internetworld from '../../assets/images/icons/internetworld.gif';
import seo from '../../assets/images/icons/seo.gif';
import Footer from '../shared/Footer.jsx';
import './Blogs.css';
const Business = () => {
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
      <h1 className="text-5xl md:text-6xl font-bold mb-4">Business</h1>
      {/* <!-- Breadcrumb --> */}
     <Breadcrumbs/>
    </div>
  </section>
    
<section className='mx-2 mt-5 py-5'>
      <div className='bg-cover bg-center flex flex-col text-center
       items-center justify-center px-5 relative'>
            {/* <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-lime-400 pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             
              [ Business ]
            </div> */}
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full 
            pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
             Seamless Integration of Technology for Business Advancement.</h1>
          </div>


<div className='bg-cover bg-center flex flex-col text-center items-center justify-center px-5 relative'>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             
             What Do We Serve ?
            </div>
           <h1 className='text-2xl sm:text-3xl md:text-3xl lg:text-3xl w-[80%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Unlock growth possibilities with our tailored IT solutions in the business section. Elevate efficiency and innovation for your enterprise success.</h1>
          </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center  p-5 mx-5">

  {[
    { img: brand, title: "Branding" },
    { img: globalmarketing, title: "Branding Name" },
    { img: signpost, title: "Brand Guidelines" },
    { img: strategic, title: "Strategy" },
    { img: seo, title: "S.E.O" },
    { img: internetworld, title: "Digital Marketing" },
    
  ].map((item, index) => (
    <div key={index} className="flex flex-col sm:flex-row items-center  gap-4 text-text">
      <img 
        src={item.img} 
        alt={item.title} 
        className="w-16 h-16 sm:w-20 sm:h-20 border-lime-400 border-2 justify-start
        items-start text-start p-2 border-dashed rounded-full object-cover"
      />
      <h3 className="text-base sm:text-lg font-semibold text-center sm:text-left mt-2 sm:mt-0">{item.title}</h3>
    </div>
  ))}

</div>

<div className='bg-cover bg-center flex flex-col text-center items-center justify-center px-5 relative'>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                  rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
             How We Do It?
              
            </div>
            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl w-[70%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Empowering business growth through our strategic expertise.</h1>
          </div>

 <div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={branding} className='w-200 h-90 rounded-xl shadow-xl' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text items-center p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>Branding </h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>At our IT firm, we understand the power of branding in the digital realm. Our expert team crafts cohesive brand identities that resonate, using creative design and strategic messaging to leave a lasting impression. Elevate your digital presence and stand out in the competitive landscape with our comprehensive branding solutions.</p>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>Branding Name</h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>Within branding's dynamic sphere, the "branding name" stands as a key symbol, capturing each collaborating enterprise's essence. Merging effortlessly with their brand, it elevates their influence in a competitive arena. This name bears weight, shaping brand identities and ensuring rapid recognition among their esteemed audience. Tailored for our IT site, the "branding name" embodies partner enterprises, including values, services, and principles.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={bdName} className='w-full h-auto max-h-[380px] rounded-xl shadow-xl' alt=""/>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={bdGuideline} className='w-full h-auto max-h-[380px] rounded-xl shadow-md' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text  p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>Branding Guidelines</h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>Explore our concise branding guidelines - a roadmap for a consistent and compelling brand identity. From logo application to color palettes, fonts, and communication tone, our guidelines ensure your brand's resonance across all touchpoints. Elevate your brand's impact with our clear and effective branding directives.</p>
</div>
  </div>



  <div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>Strategy</h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>Discover our strategic prowess - where technology meets innovation to drive business success. With a focus on tailored solutions, we create IT strategies that align with your goals. Seamlessly integrate technology to elevate efficiency and growth. Unlock your potential with our strategic IT expertise.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={strategy}  className='w-full h-auto max-h-[380px] rounded-xl shadow-md' alt=""/>
</div>
  </div>

  <div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={digitalMarkating}  className='w-full h-auto max-h-[380px] rounded-xl shadow-md' alt=""/>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>Digital Marketing</h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>Experience the power of digital marketing tailored for the IT landscape. Our strategic approach leverages cutting-edge techniques to boost your online presence, attract tech-savvy audiences, and drive meaningful engagement. From SEO optimization to targeted campaigns, we navigate the digital realm to showcase your IT prowess and ensure your message resonates in the tech-savvy world.</p>
</div>
  </div>

<div className='flex flex-col md:flex-row gap-6 mx-4 sm:mx-6 lg:mx-10 mt-10'>

<div className='w-full md:w-1/2 bg-transparent rounded-lg text-text p-4'>
<h2 className='text-start text-3xl sm:text-4xl lg:text-5xl mt-5 font-semibold mb-4'>S.E.O</h2>
                            <p className='text-start text-base sm:text-lg leading-relaxed mt-5'>Amplify your IT presence with our specialized SEO strategies. We intricately optimize your online content to secure top rankings on search engines, ensuring your IT solutions stand out in the digital arena. Our SEO expertise drives organic traffic, connecting your offerings with the right tech-driven audience and fostering lasting online visibility.</p>
</div>
<div className='w-full md:w-1/2 bg-transparent rounded-lg p-5 mt-6 flex flex-col'>
<img src={seoFile}  className='w-full h-auto max-h-[380px] rounded-xl shadow-md' alt=""/>
</div>
  </div>

  </section>
<Footer/>
  </>

  )
}

export default Business
