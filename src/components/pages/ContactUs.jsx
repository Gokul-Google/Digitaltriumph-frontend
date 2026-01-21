import React, {useRef, useState, useEffect} from 'react'
import Navbar from '../shared/Navbarcommon';
import {useLocation} from 'react-router-dom'; 
import axios from 'axios';
import './ContactUs.css';
import emailjs from '@emailjs/browser';
//import { Lightbulb, MapPin, Mail, Phone, ChartBar } from 'lucide-react';
import {InternationalSlider} from '../shared/BrandSlider';
import Footer from '../shared/Footer';
import { BiChat } from 'react-icons/bi';
import Breadcrumbs from '../shared/Breadcrumbs';
import email from '../../assets/images/icons/email.gif';
import locations from '../../assets/images/icons/location.gif';
import contact from '../../assets/images/icons/contact.gif';
import chat from '../../assets/images/icons/chat.gif';

const ContactUs = () => {
const location = useLocation();
const [time, setTime] = useState(new Date());
useEffect(()=>{
const timer = setInterval(()=>setTime(new Date()),1000);
return ()=>clearInterval(timer);
},[]);

const formatTime = (tz) =>
   time.toLocaleString("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

const [planDetails, setPlanDetails] = useState({
  planName:'',
price:'',
billing:'',
});

useEffect(()=>{
  if(location.state){
    setPlanDetails(location.state)
  }
},[location.state])
   
  const form = useRef();

  const sendEmail = async (e) => {
    e.preventDefault();
 
    emailjs
      .sendForm(
        "service_jd3dz9w", 
        "template_oswy7or",
        form.current,
        "Up7RWFJekgJdeVqIp"
      )
      .then(
        () => {
          alert("Message sent successfully!");
        },
        (error) => {
          alert("Failed to send message.");
          console.log(error);
        }
      );

      const formDate = new FormData(form.current);
      const payload = Object.fromEntries(formDate.entries());

      await fetch(`${import.meta.env.VITE_BASE_URL}/api/contact-messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      form.current.reset();
  };
  return (
    <>

      {/* <!-- Hero Section --> */}
      <section className="relative bg-cover text-white bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
        style={{ backgroundImage: "url('../../src/assets/images/hero-bg-scaled1.png')" }}>
        <div className='w-75'>
          <Navbar /></div>
        {/* <!-- Wave Background (SVG) --> */}
        {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          {/* <!-- Breadcrumb --> */}
        <Breadcrumbs/>
        </div>
      </section>
      {/* -----contact info------ */}
      <section className='mt-10 mb-8 mx-2 '>
        <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative'>
          <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md pb-2
                rounded-full flex items-center w-auto gap-2 mb-5 mt-8 text-2xl sm:text-xl">
            {/* <Lightbulb className='text-lime-400' /> */}
            [ Let's Talk. ]
          </div>
          <h1 className='text-2xl sm:text-3xl md:text-3xl lg:text-3xl w-[70%] max-w-full pb-4 text-text mt-2 mb-7 font-bold landing-snug'>
            Give us a call or drop by anytime, We endeavor to answer all inquiries to contact us within 24 hours on business days.</h1>
        </div>

        <div className='grid grid-cols-1 items-center sm:grid-cols-2 lg:grid-cols-4 mb-8 gap-8 mx-4 relative mt-5'>
          {/* --------Location----- */}
          <div className="relative w-full h-70 bg-bg/90 shadow-xl transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] p-8 pt-10 rounded-xl
  text-text hover:text-white hover:bg-black items-center flex flex-col group">
            <div className='font-bold text-lime-400 bg-black p-2 rounded-full 
group-hover:text-black group-hover:bg-lime-400 hover:font-bold'>
  <img src={locations} className='w-18 h-18 p-1' />
  </div>
            <div className='text-2xl pb-3 mt-3 font-bold'>Head Office</div>
            <div className='text-lg items-center justify-center '>Anna Nagar, Chennai, Tamil Nadu 600040</div>
          </div>
          {/* ---------Email------- */}
          <div className="relative w-full h-70 bg-bg/90 shadow-xl
            hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] p-8 pt-10 rounded-xl
  text-text hover:text-white hover:bg-black items-center flex flex-col group">
            <div className='font-bold text-lime-400 bg-black p-2 rounded-full 
group-hover:text-black group-hover:bg-lime-400 hover:font-bold'>
  <img src={email} className='w-20 h-20' />
  </div>
            <div className='text-3xl pb-3 mt-3 font-bold'>Email Us</div>
            <div className='text-lg items-center justify-center max-w-[220px]'>Contact@digitaltriumph.in</div>
          </div>
          {/* -------Call------- */}
           <div className="relative w-full h-70 bg-bg/90 shadow-xl
            hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] p-8 pt-10 rounded-xl
  text-text hover:text-white hover:bg-black items-center flex flex-col group">
            <div className='font-bold text-lime-400 bg-black p-2 rounded-full 
group-hover:text-black group-hover:bg-lime-400 hover:font-bold'>
    <img src={contact} className='w-18 h-18' />
  </div>
            <div className='text-3xl pb-3 mt-3 font-bold'>Call Us</div>
            <div className='text-lg items-center justify-center max-w-[220px]'>+91 44 3557 5582</div>
          </div>
          {/* ------chat-------- */}
           <div className="relative w-full h-70 bg-bg/90 shadow-xl
            hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)] p-8 pt-10 rounded-xl
  text-text hover:text-white hover:bg-black items-center flex flex-col group">
            <div className='font-bold text-lime-400 bg-black p-2 rounded-full 
group-hover:text-black group-hover:bg-lime-400 hover:font-bold'>
  <img src={chat} className='w-18 h-18' />
  </div>
            <div className='text-3xl pb-3 mt-3 font-bold'>Live Chat</div>
            <div className='text-lg items-center justify-center max-w-[220px]'>livechat@tekmino.com</div>
          </div>
        </div>

      </section>

{/* ----Branch----- */}
<section
  className="mt-5 mx-3 rounded-xl py-6
             "
>


  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 bg-bg dark:bg-transparent
 place-items-center">

    {/* INDIA */}
    <div
      className="relative w-full max-w-[350px] h-[400px] rounded-xl text-bg
             bg-no-repeat bg-contain flex items-center justify-center
              hover:text-lime-400/80"
      style={{
        backgroundImage:
      document.documentElement.classList.contains("dark")
        ? "url('/src/assets/images/indiamapdark.png')" // dark map for light mode
        : "url('/src/assets/images/indiamaplight.png')", // light map for dark mode
      
    backgroundPosition: "center",
  }}
    >
    <div className="absolute inset-0 rounded-lg
                 backdrop-blur-sm">
</div>
      <div className="relative text-bg z-10 text-center">
        <h3 className="text-3xl font-semibold">India (IST)</h3>
        <p className="text-2xl mt-2">{formatTime("Asia/Kolkata")}</p>
      </div>
    </div>

    {/* UAE */}
    <div
      className="relative w-full max-w-[350px] h-[400px] rounded-xl
             bg-no-repeat bg-contain flex items-center justify-center
             hover:text-lime-400/80"
      style={{
        backgroundImage:
      document.documentElement.classList.contains("dark")
      ? "url('/src/assets/images/uaemapdark.png')"
      : "url('/src/assets/images/uaemaplight.png')",
        backgroundPosition: "center",
      }}
    >
     <div className="absolute inset-0 rounded-lg
                backdrop-blur-sm">
</div>
      <div className="relative z-10 text-center">
        <h3 className="text-3xl font-semibold">UAE (GST)</h3>
        <p className="text-2xl mt-2">{formatTime("Asia/Dubai")}</p>
      </div>
    </div>

    {/* BELGIUM */}
    <div
      className="relative w-full max-w-[350px] h-[400px] rounded-xl
             bg-no-repeat bg-contain flex items-center justify-center
             hover:text-lime-400/80"
      style={{
         backgroundImage:
      document.documentElement.classList.contains("dark")
      ? "url('/src/assets/images/belgiumdark.png')"
      :"url('/src/assets/images/belgiumlight.png')",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 rounded-lg
                backdrop-blur-sm">
</div>
      <div className="relative z-10 text-center">
        <h3 className="text-3xl font-semibold ">Belgium (CET)</h3>
        <p className="text-2xl mt-2">{formatTime("Europe/Brussels")}</p>
      </div>
    </div>

  </div>
</section>

{/* ----Address---- */}
<section className="mt-5 mx-2 py-6">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10">

    {/* Chennai */}
    <div className="bg-bg shadow-xl p-8 rounded-lg text-text">
      <h1 className="text-xl font-semibold mb-2">Chennai</h1>
      <p className="text-sm leading-relaxed">
        ADDRESS: AC 149, Plot No 4920, AC Block, 3rd Floor, Achu Towers,
        2nd Avenue, Anna Nagar, Chennai - 600040
      </p>
    </div>

     {/* Chennai */}
    <div className="bg-bg shadow-xl p-8 rounded-lg text-text">
      <h1 className="text-xl font-semibold mb-2">USE</h1>
      <p className="text-sm leading-relaxed">
        ADDRESS: AC 149, Plot No 4920, AC Block, 3rd Floor, Achu Towers,
        2nd Avenue, Anna Nagar, Chennai - 600040
      </p>
    </div>

    {/* Cochin */}
    <div className="bg-bg shadow-xl p-8 rounded-lg text-text">
      <h1 className="text-xl font-semibold mb-2">Belgium</h1>
      <p className="text-sm leading-relaxed">
        ADDRESS: No. 55/1630, 1st Floor, Parakkottu Towers,
        Club Road 7th Cross Road, Girinagar, Kadavanthra,
        Ernakulam, Kerala - 682020
      </p>
    </div>

  </div>
</section>
      {/* -----contact form---- */}
      <section className='mt-10 mb-2 px-3 mx-2'>
       <div className='grid grid-cols-1 sm:grid-cols-2 rounded-xl mt-8 mx-3 px-3 py-5 gap-8 items-center'>
<div className='p-2'>
 <form
  ref={form}
  onSubmit={sendEmail}
  className="flex bg-bg shadow-xl z-50 rounded-xl p-5 sm:p-6 md:p-8
             flex-col gap-6
             w-full max-w-2xl mx-auto"
>
  <h1 className="text-xl sm:text-2xl font-bold text-text mb-2">
    Feel Free Contact with Us!
  </h1>

  {/* Name + Email */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {/* Full Name */}
    <div className="relative">
      <input
        type="text"
        name="name"
        placeholder=" "
        className="peer w-full bg-bg border border-gray-200 shadow-md rounded-lg
                   px-4 pt-4 pb-2 sm:pt-5 text-text
                   focus:outline-none focus:border-lime-400"
      />
      <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500
                        backdrop-blur-sm px-1 transition-all duration-200 rounded-full
                        peer-placeholder-shown:top-1/2
                        peer-placeholder-shown:text-base
                        peer-focus:top-0
                        peer-focus:text-sm
                        peer-focus:text-lime-400
                        peer-not-placeholder-shown:top-0
      peer-not-placeholder-shown:text-sm">
        Full Name*
      </label>
    </div>

    {/* Email */}
    <div className="relative">
      <input
        type="email"
        name="email"
        placeholder=" "
        className="peer w-full bg-bg border border-gray-200 shadow-md rounded-lg
                   px-4 pt-4 pb-2 sm:pt-5 text-text
                   focus:outline-none focus:border-lime-400"
      />
      <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500
                        backdrop-blur-sm px-1 transition-all duration-200 rounded-full
                        peer-placeholder-shown:top-1/2
                        peer-placeholder-shown:text-base
                        peer-focus:top-0
                        peer-focus:text-sm
                        peer-focus:text-lime-400
                        peer-not-placeholder-shown:top-0
      peer-not-placeholder-shown:text-sm">
        Email Address*
      </label>
    </div>
  </div>

  {/* Phone + Service */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {/* Phone */}
    <div className="relative">
      <input
        type="tel"
        name="phone"
        placeholder=" "
       className="peer w-full bg-bg border border-gray-200 shadow-md rounded-lg
                   px-4 pt-4 pb-2 sm:pt-5 text-text
                   focus:outline-none focus:border-lime-400"
      />
      <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500
                        backdrop-blur-sm px-1 transition-all duration-200 rounded-full
                        peer-placeholder-shown:top-1/2
                        peer-placeholder-shown:text-base
                        peer-focus:top-0
                        peer-focus:text-sm
                        peer-focus:text-lime-400
                        peer-not-placeholder-shown:top-0
      peer-not-placeholder-shown:text-sm">
        Phone Number*
      </label>
    </div>

    {/* Service */}
    <div className="relative">
      <select
        name="service"
        className="peer w-full bg-bg border border-gray-200 rounded-lg
                   px-1 pt-5 pb-2 text-text shadow-md
                   focus:outline-none focus:border-lime-400"
      >
        <option value=""disabled hidden>Select Service</option>
        <option className="bg-slate-900 text-white" value="IT Services">IT Services</option>
        <option className="bg-slate-900 text-white" value="Branding and Marketing Solutions">
          Branding and Marketing Solutions
        </option>
        <option className="bg-slate-900 text-white" value="HR Solutions">HR Solutions</option>
        <option className="bg-slate-900 text-white" value="Careers">Careers</option>
      </select>
      <label className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500
                        backdrop-blur-sm px-1 transition-all duration-200 rounded-full
                        peer-placeholder-shown:top-1/2
                        peer-placeholder-shown:text-base
                        peer-focus:top-0
                        peer-focus:text-sm
                        peer-focus:text-lime-400
                        peer-not-placeholder-shown:top-0
      peer-not-placeholder-shown:text-sm">
        Tell us what you need help with*
      </label>
    </div>
  </div>

  {/* Hidden Fields */}
  {/* <input type="hidden" name="plan_name" value={planDetails.planName} />
  <input type="hidden" name="plan_price" value={planDetails.price} />
  <input type="hidden" name="billing_type" value={planDetails.billing} /> */}

  {/* Message */}
  <div className="relative">
    <textarea
      name="message"
      placeholder=" "
      className="peer w-full min-h-[120px] sm:min-h-[140px]
             bg-bg border border-gray-200 rounded-lg
             px-4 pt-4 pb-2 shadow-md
             focus:outline-none focus:border-lime-400"
    />
    <label className="absolute left-4 top-4 text-gray-400 rounded-full
                     backdrop-blur-sm px-1 transition-all duration-200
                      peer-focus:-top-2
                      peer-focus:text-sm
                      peer-focus:text-lime-400 
                      peer-not-placeholder-shown:top-0
      peer-not-placeholder-shown:text-sm">
      Type Message*
    </label>
  </div>

 <button
  type="submit"
  className="bg-lime-400 text-black font-semibold py-2 shadow-md
             w-full sm:w-1/2 md:w-[40%] lg:w-[30%]
             rounded-full hover:bg-lime-300 transition-all mx-auto"
>
  Send Message
</button>
</form>

</div>
<div className="flex bg-bg shadow-md rounded-xl p-2 flex-col gap-8">
  <div className="w-full h-0 relative pb-[80%]"> {/* Aspect ratio container */}
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11800.374739659774!2d80.21058!3d13.08462!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52641fa412dfe7%3A0x598086211397c0d0!2sDigital%20Triumph%20Private%20Limited!5e1!3m2!1sen!2sin!4v1765369847950!5m2!1sen!2sin"
      className="absolute top-0 left-0 w-full h-full rounded-xl"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer"
    />
  </div>
</div>
       </div>

      </section>


{/* 
      <InternationalSlider /> */}
      <Footer/>
    </>
  )
}

export default ContactUs

