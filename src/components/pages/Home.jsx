import React, { useState, useEffect, useRef } from 'react'
import {DomesticSlider, InternationalSlider, TechnologySlider} from '../shared/BrandSlider.jsx';
import './home.css';
import {Link, useParams } from 'react-router-dom';
import FAQ from './FAQ.jsx';
import USMap from '../shared/USMap.jsx';
import Footer from '../shared/Footer.jsx';
import ContactPopup from '../auth/contactPopup.jsx';
import info from '../../assets/images/icons/info.gif'
import Aboutimg from '../../assets/images/about-img.jpg'
import profile1 from '../../assets/images/profile1.jpg';
import profile2 from '../../assets/images/profile2.jpg';
import profile3 from '../../assets/images/profile3.jpg';
import profile4 from '../../assets/images/profile4.jpg';
import explore1 from '../../assets/images/explore1.jpg';
import explore2 from '../../assets/images/explore2.webp';
import explore3 from '../../assets/images/explore3.webp';
import explore4 from '../../assets/images/explore4.webp';
import explore5 from '../../assets/images/explore5.webp';
import project1 from '../../assets/images/project-1.webp';
import project2 from '../../assets/images/project-2.webp';
import project3 from '../../assets/images/project-3.webp';
import project4 from '../../assets/images/project-4.webp';
import Aboutcircle from '../../assets/images/about-circle-text.png'
import commonBg from '../../assets/images/common-bg.webp';
import laptopcode from '../../assets/images/icons/laptop.gif';
import dedicatedServer from '../../assets/images/icons/dedicatedServer.gif';
import graphicsSoftware from '../../assets/images/icons/graphicsSoftware.gif';
import internet from '../../assets/images/icons/internet.gif'
import serverSecurity from '../../assets/images/icons/serverSecurity.gif'
import Slider from '../shared/Slider.jsx'
import gsap from 'gsap';
import axios from 'axios';
import DOMPurify from "dompurify";
import { Lightbulb } from 'lucide-react';
import { FaLaptopCode } from "react-icons/fa6";
import { LuReceiptIndianRupee } from 'react-icons/lu';
import { TbCloudComputing, TbSettingsCode } from 'react-icons/tb';
import { LiaNetworkWiredSolid } from 'react-icons/lia';
import { SiDatabricks } from 'react-icons/si'
import Iconthrowable from './Iconthrowable.jsx';
import usecount from '../shared/usecount.jsx';
import {useNavigate} from 'react-router-dom'


const Home = () => {

  useEffect(()=>{
    document.body.classList.add('loaded')
  },[]) 
  const navigate = useNavigate();
  
  const count1 = usecount(0, 40, 800, 20, true);
   const count2 = usecount(0, 25, 800, 20, true);

  const [qactive, setQactive] = useState(false);
  const [isYearly, setIsYearly] = useState(false);


  const elementRef = useRef(null);
  const [activeCard, setActiveCard] = useState(1);
  const [activeTab, setActiveTab] = useState("manageit");
  const iconsContainerRef = useRef(null);

  // const blogs = [
  //   {
  //     id: 1,
  //     title: "How to Successfully Migrate Your Business to the Cloud",
  //     img: "../src/assets/images/blog-post-1.webp",
  //     category: "Development",
  //     author: "Eade Marren",
  //     desc:
  //       "In today's fast-paced business environment, migrating to the cloud has become more of a necessity than a choice..."
  //   },
  //   {
  //     id: 2,
  //     title: "Building a Stronger Workforce with IT Training",
  //     img: "../src/assets/images/blog-post-2.webp",
  //     category: "Cybersecurity",
  //     author: "Eade Marren"
  //   },
  //   {
  //     id: 3,
  //     title: "Optimizing Your IT Budget: Tips and Strategies",
  //     img: "../src/assets/images/blog-post-3.webp",
  //     category: "Automation",
  //     author: "Eade Marren"
  //   },
  //   {
  //     id: 4,
  //     title: "The Top 5 IT Challenges Faced by Modern Enterprises",
  //     img: "../src/assets/images/blog-post-4.webp",
  //     category: "Cybersecurity",
  //     author: "Eade Marren"
  //   },
  //   {
  //     id: 5,
  //     title: "The Top 5 IT Challenges Faced by Modern Enterprises",
  //     img: "../src/assets/images/blog-post-5.webp",
  //     category: "Cybersecurity",
  //     author: "Eade Marren"
  //   },
  // ];

const [blogs, setBlogs] = useState([]);
const [featured, setFeatured] = useState(null);
  const [rest, setRest] = useState([]);
  const {category, slug } = useParams();



const getExcerptWithLinks = (html, maxLength = 180) => {
  if (!html) return "";

  // Sanitize allowed tags
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["a", "strong", "em", "p"],
    ALLOWED_ATTR: ["href", "target", "rel"],
  });

  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = clean;

  // Get first paragraph only
  const firstParagraph = tempDiv.querySelector("p");
  if (!firstParagraph) return "";

  let text = firstParagraph.textContent || "";

  // Truncate text
  if (text.length > maxLength) {
    text = text.slice(0, maxLength) + "...";
  }

  // Preserve inline HTML (links, strong, em)
  const walker = document.createTreeWalker(
    firstParagraph,
    NodeFilter.SHOW_TEXT
  );

  let count = 0;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (count + node.length > maxLength) {
      node.textContent =
        node.textContent.slice(0, maxLength - count) + "...";
      break;
    }
    count += node.length;
  }

  return firstParagraph.outerHTML;
};

  // useEffect(()=>{
  //   const fetchBlogs =  async ()=>{
  //     try {
  //       const res = await axios.get(
  //         `${import.meta.env.VITE_BASE_URL}/api/blog/blogsAll`,
  //       );
  //       console.log(res.data);
  //       if(res.data.length > 0){
  // setFeatured(res.data[0]); // first blog as featured
  //         setRest(res.data.slice(1)); // the rest
  //       }
      
  //     } catch (error) {
  //       console.error("Failed to fetch blogs", error);
  //     }
  //   };
  //   fetchBlogs();
  // },[]);
  useEffect(() => {
  const fetchData = async () => {
    try {
      if (category && slug) {
        // 1️⃣ Fetch single blog
        const blogRes = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/blog/blogs/${category}/${slug}`
        );

        // 2️⃣ Fetch all blogs
        const allRes = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/blog/blogs`
        );

        const allBlogs = Array.isArray(allRes.data) ? allRes.data : [];

        setFeatured(blogRes.data);
        setRest(allBlogs.filter(b => b._id !== blogRes.data._id));
      } else {
        // Home / blog listing page
        const res = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/api/blog/blogs`
        );

        const blogs = Array.isArray(res.data) ? res.data : [];

        if (blogs.length > 0) {
          setFeatured(blogs[0]);
          setRest(blogs.slice(1));
        }
      }
    } catch (error) {
      console.error("Failed to fetch blogs", error);
    }
  };

  window.scrollTo({ top: 0, behavior: "smooth" });
  fetchData();
}, [category, slug]);


  const handleSubmit = (plan)=>{
    navigate('/contactus',{
      state:{
        planeName: plan.name,
        price: isYearly ? plan.priceYear : plan.priceMonth,
      billing: isYearly ? "Yearly" : "Monthly",
      }
    })
  }


  const tabclass = (tab) => {
    return activeTab === tab ?
      "bg-lime-400 rounded-xl p-3 font-bold text-black " :
      ""
  }

  useEffect(() => {
    const container = iconsContainerRef.current;
    if (!container) return;

    const icons = Array.from(container.children);
    const placedPositions = [];

    const getRandomPosition = (iconWidth, iconHeight) => {
      const maxAttempts = 100;
      let attempt = 0;

      while (attempt < maxAttempts) {
        const x = Math.random() * (container.offsetWidth - iconWidth);
        const y = Math.random() * (container.offsetHeight - iconHeight);
        const overlaps = placedPositions.some(pos => {
          return !(
            x + iconWidth < pos.x ||
            x > pos.x + pos.width ||
            y + iconHeight < pos.y ||
            y > pos.y + pos.height
          );
        });

        if (!overlaps) {
          placedPositions.push({ x, y, width: iconWidth, height: iconHeight });
          return { x, y };
        }
        attempt++;
      }

      // fallback if can't find non-overlapping spot
      return { x: 0, y: 0 };
    };

    icons.forEach((icon) => {
      const { width, height } = icon.getBoundingClientRect();
      const { x, y } = getRandomPosition(width, height);

      gsap.fromTo(
        icon,
        { x: x, y: -100, opacity: 0 },
        { x: x, y: y, opacity: 1, duration: 1 + Math.random(), ease: "bounce.out" }
      );
    });
  }, []);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(
  //     ([entry]) => {
  //       if (entry.isIntersecting) {
  //         setStartCount(true);
  //       }
  //     },
  //     { threshold: 0.5 }
  //   );
  //   if (elementRef.current) observer.observe(elementRef.current);
  //   return () => observer.disconnect();
  // }, [])
  // useEffect(() => {
  //   if (!startCount) return;
  //   let start = 1;
  //   let end = 10;
  //   let duration = 500; //1 sec
  //   let stepTime = 80;

  //   let step = (end - start) / (duration / stepTime);
  //   const timer = setInterval(() => {
  //     start += step;
  //     if (start >= end) {
  //       start = end;
  //       clearInterval(timer);
  //     }
  //     setCount(Math.floor(start))
  //   }, stepTime);
  //   return () => clearInterval(timer);

  // }, [startCount]);

  return (
    <>
    
      <Slider />
      <TechnologySlider />
      <section className='mt-1 mb-8 mx-2'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 items-center'>
          <div className='p-2 '>
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
                rounded-full flex items-center w-[240px] gap-2 mb-2 text-sm sm:text-base">
              <img src={info} className='w-10 h-10 text-lime-400' />  About Our Company
            </div>
            <h1 className='text-2xl sm:text-3xl font-bold leading-snug mb-4'>Experience the difference with our cutting-edge IT solutions.</h1>
            <div className='relative w-full'>
              <img src={Aboutimg} alt="" className='w-full rounded-lg' />
           <div className="hidden lg:block absolute right-80 -top-0 w-10 h-14 bg-transparent backdrop-blur-xl  clip-path-slash"></div>

              {/* <div className="absolute w-95 pb-2 bg-[#101828] px-2 top-0 right-0 flex items-center gap-2"> */}
              <div className="absolute top-0 right-2 sm:right-4 lg:-right-0 bg-transparent backdrop-blur-xl 
               
                        px-0 py-2  flex items-center gap-1">
                <div className='flex items-center -space-x-4'>
                  <img src={profile1} className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src={profile2} className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src={profile3} className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src={profile4} className="w-10 h-10 rounded-full border-2 border-white" />
                </div>
                <div className='w-10 h-10 flex items-center justify-center bg-lime-400 rounded-full text-black 
  font-semibold border-2 border-white'>
                  +
                </div>
                <p className='text-gray-800 w-40 font-semibold text-sm'>More 10+ Clients Global Reviews IT Solution.</p>
              </div>

            </div>
          </div>
          <div className='flex flex-col gap-8 mx-3'>
            <p className=" font-semibold leading-relaxed">
              At Digital Triumph, we empower enterprises to enhance their worth through tailored software development, product design, quality assurance, and consultancy services.
            </p>
            <div className="flex items-start justify-between gap-0">

              {/* List Section */}
              <ul className="list-disc  list-inside space-y-3">
                <li className="flex items-center gap-3 font-semibold">
                  <span className="w-2 h-2 border-2 bg-lime-400 border-lime-400 
                  rounded-full flex justify-center items-center text-gray-900/90
      transition-transform duration-300 hover:rotate-180 p-3">
                    ✔
                  </span>
                  Tailored IT Solutions.
                </li>

                <li className="flex items-center gap-3 font-semibold">
                  <span className="w-2 h-2 border-2 border-lime-400 bg-lime-400 text-gray-900/90 rounded-full flex justify-center items-center 
      transition-transform duration-300 hover:rotate-180 p-3">
                    ✔
                  </span>
                  Future-Ready Infrastructure.
                </li>

                <li className="flex items-center gap-3 font-semibold">
                  <span className="w-2 h-2 border-2 bg-lime-400 border-lime-400
                  text-gray-900/90 rounded-full flex justify-center items-center 
      transition-transform duration-300 hover:rotate-180 p-3">
                    ✔
                  </span>
                  Industry Expertise.
                </li>
              </ul>

              {/* Rotating Circle */}
              {/* <div className="relative w-28 h-28 flex items-center justify-center">
                <img
                  src={Aboutcircle}
                  alt="rotate"
                  className="absolute inset-0 p-3 bg-lime-400 rounded-full w-full h-full animate-spin-slow"
                />

                <div className="w-14 h-14 bg-lime-400 rounded-full flex items-center justify-center shadow-lg">
                  <svg
                    className="w-6 h-6 text-black"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </div>
              </div> */}

            </div>



            <div className="flex flex-col justify-center sm:flex-row gap-8 mt-4">
              <div className=" min-h-[240px] sm:h-[220px] backdrop-blur-lg bg-gray-700/10
               p-4 rounded-lg px-8 shadow-lg flex-1 flex flex-col items-center justify-center 
               text-center">
                 <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold">{count1}%</h1> 
                <h3 className="text-3xl font-semibold mt-1">Better</h3>
                <p className="text-lg mt-2 ">
                  Transforming Ideas into Digital Excellence.
                </p>
              </div>

            <div className=" bg-gray-700/10 min-h-[240px] sm:h-[220px] backdrop-blur-lg dark:bg-black/90
               p-4 rounded-lg px-8 shadow-lg flex-1 flex flex-col items-center justify-center 
               text-center">
                 <h1 className="text-4xl sm:text-6xl lg:text-6xl font-bold">{count2}%</h1>
                <h3 className="text-3xl font-semibold mt-1">Faster</h3>
                <p className="text-lg mt-2">
                  Delivering Solutions Rapidly with Efficiency.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* -----Our Working process----- */}
      <section className='mt-5 mb-8 mx-2'>

        <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative rounded-xl px-6 py-12 overflow-hidden'
          style={{ backgroundImage: `url(${commonBg})` }}>
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-4xl"></div>
          <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-white
                rounded-full flex items-center w-[240px] gap-2 mb-2 text-sm sm:text-base">
            <img src={info} className='w-10 h-10 text-lime-400' />
            Our Working Process
          </div>
          <h1 className='text-2xl sm:text-3xl lg:text-4xl w-full lg:w-[60%] z-20
      font-semibold text-white leading-snug mb-4'>Transform Your Business in 3 Simple Steps.</h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3
                gap-8 sm:gap-12 lg:gap-20 mt-16 relative">


            {/* Column 1 */}
            <div className="relative w-full max-w-[320px] bg-black/80 backdrop-blur-xl p-8 pt-16 rounded-xl
  text-white text-start
  transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]">

              {/* Floating Number Badge */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-lime-400 text-black text-3xl font-bold 
                      rounded-full flex items-center justify-center
                      shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                  01.
                </div>
              </div>

              {/* Content */}
              <h2 className="text-2xl font-bold mb-8 mt-2">Deep Discovery & Planning</h2>
              <p className="text-gray-300">
                We analyze your business goals, audience, and technology needs to create a clear, data-driven 
                roadmap for success—ensuring the right solution before development begins.
              </p>

              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[60%] right-[-95px] -translate-y-1/2">
                <div className="w-24 border-dashed border-lime-400 border-b-4"></div>
              </div>
            </div>

            {/* Column 2 */}
           <div className="relative w-full max-w-[320px] bg-black/80 backdrop-blur-xl p-8 pt-16 rounded-xl
  text-white text-start
  transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]">

              {/* Floating Number Badge */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-lime-400 text-black text-3xl font-bold 
                      rounded-full flex items-center justify-center 
                      shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                  02.
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-8 mt-2">Development & Implement</h2>
              <p className="text-gray-300">
                We build and deploy reliable, scalable solutions using modern technologies—turning ideas into fully functional digital products.
              </p>

              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[60%] right-[-95px] -translate-y-1/2">
                <div className="w-24 border-dashed border-lime-400 border-b-4"></div>
              </div>
            </div>

            {/* Column 3 */}
        <div className="relative w-full max-w-[320px] bg-black/80 backdrop-blur-xl p-8 pt-16 rounded-xl
  text-white text-start
  transition-all duration-300
  hover:scale-[1.03]
  hover:shadow-[0_0_30px_rgba(0,0,0,0.4)]">

              {/* Floating Number Badge */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-lime-400 text-black text-3xl font-bold 
                      rounded-full flex items-center justify-center 
                      shadow-[0_10px_20px_rgba(0,0,0,0.4)]">
                  03.
                </div>
              </div>

              <h2 className="text-2xl font-bold mb-8 mt-2">Optimization & Support</h2>
              <p className="text-gray-300">
                We monitor, optimize, and support your systems to ensure peak performance, security, and long-term reliability.
              </p>
            </div>

          </div>

        </div>
      </section>
      {/* -------Explore Service------ */}
      <section className='mt-8 pt-16 mb-8 mx-5 '>

        <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
                rounded-full flex items-center w-[220px] gap-2 mb-2 text-sm sm:text-base">
          <img src={info} className='w-10 h-10 text-lime-400' />
          Explore Services
        </div>
        <h1 className='text-3xl sm:text-4xl md:text-3xl lg:text-3xl lg:w-[70%] max-w-full pb-4 mt-2 mb-7 font-bold landing-snug'>
  Providing Tailored IT Solution <br /> Ensuring Seamless Business Growth, Success.
</h1>

        <div className='w-full' >
          {/* Service Tab */}
          {/* <div className='flex overflow-x-auto lg:overflow-visible gap-4 scrollbar-hide shadow-md
          font-bold p-4 rounded-xl bg-gradient-to-t from-black/10 via-transparent to-black/10 
          backdrop-blur-xl text-center'> */}

<div className="relative rounded-xl overflow-hidden shadow-md">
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

            <div id="managed" className={`scroll-md-28 flex items-center flex-1 min-w-[150px] justify-center gap-2 ${activeTab == "manageit" ? "active-tab" : ""}`}
              onClick={() => setActiveTab("manageit")}>
              <div className={`${tabclass('manageit')} flex`}>
                <div className={`${activeTab === 'manageit'
                  ? "font-bold"
                  : "font-bold invisible"
                  }`}>
                  01.</div>
                <div>Managed IT Services</div>
              </div>
            </div>


            <div id="cloud" className={`scroll-md-28 flex items-center flex-1 min-w-[150px] justify-center gap-2 ${activeTab == "cloud" ? "active-tab" : ""}`}
              onClick={() => setActiveTab("cloud")}>
              <div className={`${tabclass('cloud')} flex`}>
                <div className={`${activeTab === 'cloud'
                  ? "font-bold"
                  : "hidden"
                  }`}>02.</div>
                <div > Cloud Computing</div>
              </div>
            </div>

            <div  id="development" className={`scroll-mt-20 flex items-center flex-1 min-w-[150px] justify-center gap-2 ${activeTab == "development" ? "active-tab" : ""}`}
              onClick={() => setActiveTab("development")}>
              <div className={`${tabclass('development')} flex`}>
                <div className={`${activeTab === 'development'
                  ? "font-bold"
                  : "hidden"
                  }`}>03.</div>
                <div> Software Development</div>
              </div>
            </div>

            <div className={`flex items-center flex-1 min-w-[150px] justify-center gap-2 ${activeTab == "network" ? "active-tab" : ""}`}
              onClick={() => setActiveTab("network")}>
              <div className={`${tabclass('network')} flex`}>
                <div className={`${activeTab === 'network'
                  ? "font-bold"
                  : "hidden"
                  }`}>04.</div>
                ERP Consulting
              </div>
            </div>

            {/* <div className={`flex items-center flex-1 min-w-[150px] justify-center gap-2 ${activeTab == "data" ? "active-tab" : ""}`}
              onClick={() => setActiveTab("data")}>
              <div className={`${tabclass('data')} flex`}>
                <div
                  className={`${activeTab === 'data'
                    ? "font-bold"
                    : "hidden"
                    }`}
                >05.</div>
                <div> Data Backup</div>
              </div>
            </div> */}
          </div>
</div>

          {/* Tab Content */}
          <div className="mt-6 bg-black/5 rounded-lg ">
            <div className="flex flex-col gap-6 md:flex-row md:gap-10 gap-6 mx-5 mt-3">
              {/* Example content, replace with dynamic tab content */}
              {activeTab === "manageit" && (
                <>

                  <div className=' mx-5 mt-3 w-full md:w-1/2 bg-transparent rounded-lg
    p-5 flex flex-col items-start '>
                    <div className='mb-4'>
                      <img src={laptopcode} className='bg-lime-400 w-25 h-25 p-1 rounded-full text-black
        neon-hover' size={110} />
                    </div>
                    <h2 className='text-start text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4'>Comprehensive Managed IT Services for Business Efficiency </h2>
                    <p className='text-start text-lg'>Our Managed IT Services provide end-to-end monitoring, maintenance, and support for your IT infrastructure. We proactively identify and resolve issues before they impact your operations, ensuring maximum uptime, security, and performance. From network management to data protection, we help your business stay agile, secure, and future-ready.</p>
                  <div className="flex flex-wrap gap-3 mt-6 justify-center sm:justify-start">
  <span className="px-4 py-2 text-sm sm:text-base font-semibold 
    bg-gradient-to-b from-gray-200 to-gray-600 text-black rounded-full">
    IT SERVICES
  </span>

  <span className="px-4 py-2 text-sm sm:text-base font-semibold 
    bg-gradient-to-b from-gray-200 to-gray-600 text-black rounded-full">
    HR SOLUTIONS
  </span>

  <span className="px-4 py-2 text-sm sm:text-base font-semibold 
    bg-gradient-to-b from-gray-200 to-gray-600 text-black rounded-full">
    BUSINESS
  </span>
</div>

                  </div>

                  <div className='w-full md:w-1/2 bg-transparent rounded-lg p-4 '>
                    <img src={explore1} alt="" className='w-full h-auto object-cover shadow-md  rounded-lg' />
                  </div>
                </>
              )}
              {activeTab === "cloud" && (
                <>
                  <div className='mx-5 mt-3 w-full md:w-1/2 bg-transparent rounded-lg
    p-5 flex flex-col items-start'>
                    <div className='mb-4'>
                      <img src={dedicatedServer} className='bg-lime-400 w-25 h-25 p-1 rounded-full text-black
        neon-hover' size={110} />
                    </div>
                    <h2 className='text-start text-4xl font-semibold mb-4'>Cloud Computing</h2>
                    <p className='text-start text-lg'>Our Cloud Computing services enable businesses to leverage flexible, cost-effective, and secure cloud infrastructure. We help you migrate, manage, and optimize cloud environments to improve performance, enhance collaboration, and ensure data security—while reducing operational costs.</p>
                  </div>

                  <div className='w-full md:w-1/2 bg-transparent rounded-lg p-4 '>
                    <img src={explore2} alt="" className='w-full h-auto object-cover shadow-md rounded-lg' />
                  </div>
                </>
              )}
              {activeTab === "development" && (
                <>
                  <div className=' mx-5 mt-3 w-full md:w-1/2 bg-transparent rounded-lg
    p-5 flex flex-col items-start'>
                    <div className='mb-4'>
                      <img src={graphicsSoftware} className='bg-lime-400 w-25 h-25 p-1
                       rounded-full text-black
        neon-hover' size={110} />
                    </div>
                    <h2 className='text-start text-4xl font-semibold mb-4'>Software Development</h2>
                    <p className='text-start text-lg'>We build software that works the 
                      way your business does. Our Software Development services combine 
                      innovation, scalability, and performance to create custom solutions 
                      that drive efficiency, improve user experience, and accelerate digital 
                      transformation.</p>
                  </div>

                  <div className='w-full md:w-1/2 bg-transparent rounded-lg p-4 '>
                    <img src={explore3} alt="" className='w-full h-auto object-cover shadow-md rounded-lg' />
                  </div>
                </>
              )}
              {activeTab === "network" && (
                <>
                  <div className=' mx-5 mt-3 w-full md:w-1/2 bg-transparent rounded-lg
    p-5 flex flex-col items-start'>
                    <div className='mb-4'>
                      <img src={internet} className='bg-lime-400 w-25 h-25 p-1 rounded-full text-black
        neon-hover' size={110} />
                    </div>
                    <h2 className='text-start text-4xl font-semibold mb-4'>ERP Consulting</h2>
                    <p className='text-start text-lg'>SAP, Service Now, Oracle, Consulting</p>
                  </div>

                  <div className='w-full md:w-1/2 bg-transparent rounded-lg p-4 '>
                    <img src={explore4} alt="" className='w-full h-auto object-cover shadow-md rounded-lg' />
                  </div>
                </>
              )}
              {/* {activeTab === "data" && (
                <>
                  <div className='text-white mx-5 mt-3 w-full md:w-1/2 bg-transparent rounded-lg
    p-5 flex flex-col items-start shadow'>
                    <div className='mb-4'>
                      <img src={serverSecurity} className='bg-lime-400 w-25 h-25 p-1 rounded-full text-black
        neon-hover' size={110} />
                    </div>
                    <h2 className='text-start text-5xl font-semibold mb-4'>Data Backup</h2>
                    <p className='text-start text-lg'>Our Data Backup solutions safeguard your business data with automated, secure, and scalable backup systems. We ensure your information is protected against data loss, cyber threats, and system failures, enabling quick recovery and uninterrupted operations.</p>
                  </div>

                  <div className='w-full md:w-1/2 bg-transparent rounded-lg shadow p-4 '>
                    <img src={explore5} alt="" className='w-full h-auto object-cover rounded-lg' />
                  </div>
                </>
              )} */}


            </div>
          </div>

        </div>

      </section>
      {/* -----Price Section------ */}
      {/* <section className='mt-5 mb-8 mx-2'>

        <div className='bg-cover bg-center flex flex-col text-center items-center justify-center relative rounded-xl px-6 py-12 overflow-hidden'
        >
          
          <div className="absolute inset-0 bg-transparent backdrop-blur-4xl"></div>
          <div className="px-4 py-1 bg-black/40 backdrop-blur-xl text-white
                rounded-full flex items-center w-[220px] gap-2 mb-2 text-sm sm:text-base">
            <img src={info} className='w-10 h-10 text-lime-400' />
            Best pricing
          </div>
          <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl lg:w-[70%] max-w-full pb-4 text-white mt-2 mb-7 font-bold landing-snug'>Pricing Plans to Find the Right IT Support.</h1>
          <div>
            <label className="flex items-center cursor-pointer gap-3">
              <span className="text-white text-lg">Monthly</span>
              <div className='relative'>
                <input type="checkbox"
                  className="sr-only peer"
                  checked={isYearly}
                  onChange={() => setIsYearly(!isYearly)} />
                <div
                  className=" w-14 h-7 bg-black/40 rounded-full 
      peer-checked:bg-lime-500 transition-all">
                </div>

                <div
                  className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full
               shadow transition-all
               peer-checked:translate-x-7">
                </div>
              </div>
              <span className=" text-white text-lg">Yearly <span className='text-lime-400'>(Save 15%)</span> </span>
            </label>
          </div>


          <div className="grid w-full grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-5 mt-16">

            
            {[
              {
                id: "01",
                title: "Basic Plan",
                desc: "Essential Electrical Services",
                priceMonth: 99,
                priceYear: 199,
                features: [
                  "Essential IT Support",
                  "Cloud Storage (50 GB)",
                  "Monthly System Check",
                  "Basic Security Updates",
                  "Software Patches and Fixes",
                  "1 Scheduled Maintenance"
                ]
              },
              {
                id: "02",
                title: "Standard Plan",
                desc: "Complete Electrical Solutions",
                priceMonth: 249,
                priceYear: 449,
                features: [
                  "Advanced IT Management",
                  "Cloud Storage (200 GB)",
                  "Custom Software Solutions",
                  "Threat Detection Services",
                  "Data Backup and Recovery",
                  "Monthly IT Consultation"
                ]
              },
              {
                id: "03",
                title: "Premium Plan",
                desc: "Advanced Electrical Services",
                priceMonth: 499,
                priceYear: 799,
                features: [
                  "Comprehensive IT Solutions",
                  "Unlimited Cloud Storage",
                  "Priority 1-Hour Support",
                  "Cybersecurity Protection",
                  "Dedicated Account Manager",
                  "24/7 Emergency Service"
                ]
              }
            ].map((plan, index) => (

              <div
                key={index}
                onClick={() => setActiveCard(index)}
                className={` relative w-full p-8 pt-5 rounded-xl text-white cursor-pointer
    backdrop-blur-xl hover:animate-none lg:hover:animate-pulse transition-all duration-300

    ${activeCard === index
                    ? "bg-black shadow-2xl hover:scale-100 lg:hover:scale-105 border border-lime-400"
                    : "bg-gray-800/60 scale-100"}`}
              >

                

                
                <h3 className="text-2xl font-bold items-start mt-4">{plan.title}</h3>

                
                <div className="text-gray-300 mb-4">{plan.desc}</div>

                
                <div className="flex items-end gap-1 text-4xl font-bold mb-6">
                  <LuReceiptIndianRupee className="text-lime-400" />
                  <span className="text-5xl price-value"> {isYearly ? plan.priceYear : plan.priceMonth}</span>
                  <span className="text-lg text-gray-300">{isYearly ? " / year" : " / month"}</span>
                </div>

                
                <button
                  onClick={()=>handleSubmit(plan)}
                  className="inline-block w-full text-center bg-black border border-lime-400 
        text-white font-semibold px-6 py-3 rounded-full mb-6 
        hover:bg-lime-400 hover:text-black transition-all"
                >
                  Choose package ›
                </button>

                
                <ul className="space-y-3 text-gray-300">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-lime-400">✔</span> {f}
                    </li>
                  ))}
                </ul>

              </div>

            ))}

          </div>

        </div>
      </section> */}

      {/* ----Explore projects---- */}
      <section className='mt-10 mb-8 mx-2'>
        <div className=' backdrop-blur-xl px-4 pt-5 rounded-lg pb-8   '>
          <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
                rounded-full flex items-center w-[220px] gap-2 mb-2 text-sm sm:text-base">
            <img src={info} className='w-10 h-10 text-lime-400' />
            Explore Services
          </div>
          <h1 className='text-3xl sm:text-3xl md:text-3xl lg:text-3xl lg:w-[70%] max-w-full pb-4 mt-2 mb-7 font-bold landing-snug'>
            Discover How Empower <br/>for Businesses.</h1>
          <div className="space-y-10 relative">
            <div className="absolute mt-0 mb-5 w-full h-[2px] z-0 bg-gray-200"></div>
            {/* ---------------- ROW 1 ---------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-3 items-center relative">

              {/* Number Box */}
              <div className="flex justify-start lg:justify-center relative z-10">
                <div className="w-16 h-20 rounded-xl flex items-center justify-center 
            text-3xl font-bold bg-lime-400 text-black z-10">
                  01
                </div>
              </div>
              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] left-[200px] -translate-y-1/2">
                <div className="w-80 border-dashed border-lime-400 border-b-4"></div>
              </div>

              {/* <div className="justify-center opacity-100 
              lg:opacity-0 lg:hover:opacity-100 transition-opacity duration-300 pt-3 z-20">
                <img
                  src={project1}
                  className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px] rounded-xl 
                  shadow-xl"
                  alt="project"
                />
              </div> */}
<div
  className='group perspective-1000 z-20 mt-4'
>
  <div
    className="transform transition-transform duration-700 
               lg:hover:rotate-x-360"
  >
    <img
      src={project1}
      alt="project"
      className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px]
                 rounded-xl shadow-xl"
    />
  </div>
</div>


              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] right-[392px] -translate-y-1/2">
                <div className="w-100 border-dashed border-lime-400 border-b-4"></div>
              </div>

              <div className="pl-5 lg:pl-10">
                <h3 className="text-3xl font-bold z-10 mb-4">Cloud Migration System</h3>

                <p className=" leading-relaxed z-10 mb-6">
                  Many businesses struggle with outdated on-premise systems that
                  limit scalability and flexibility. Our cloud migration service
                  ensures a seamless transition to cloud platforms.
                </p>


              </div>
            </div>
            <div className="absolute mt-0 mb-5 w-full h-[2px] z-0 bg-gray-200"></div>
            {/* ---------------- ROW 2 ---------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-3 items-center relative">

              {/* Number Box */}
              <div className="flex justify-start lg:justify-center relative z-10">
                <div className="w-16 h-20 rounded-xl flex items-center justify-center 
            text-3xl font-bold bg-lime-400 text-black">
                  02
                </div>
              </div>
              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] left-[200px] -translate-y-1/2">
                <div className="w-80 border-dashed border-lime-400 border-b-4"></div>
              </div>
{/* 
              <div className="justify-center opacity-100 
              lg:opacity-0 lg:hover:opacity-100 transition-opacity duration-300 pt-3 z-20">
                <img
                  src={project2}
                  className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px] rounded-xl 
                  shadow-xl"
                  alt="project"
                />
              </div> */}

              <div
              className='group perspective-1000 z-20 mt-4'
  // className="opacity-100 lg:opacity-0 lg:hover:opacity-100 
  //            transition-opacity duration-300 pt-3 z-20"
>
  <div
    className="transform transition-transform duration-700 
               lg:hover:rotate-x-360"
  >
    <img
      src={project2}
      alt="project"
      className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px]
                 rounded-xl shadow-xl"
    />
  </div>
</div>

              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] right-[392px] -translate-y-1/2">
                <div className="w-100 border-dashed border-lime-400 border-b-4"></div>
              </div>
              <div className="pl-5 z-10 lg:pl-10">
                <h3 className="text-3xl font-bold mb-4">Mobile App Development </h3>

                <p className=" leading-relaxed mb-2">
                  A strong mobile presence is crucial for business growth in today's digital age. We design and develop custom mobile
                  applications for iOS and Android, tailored to specific.
                </p>
              </div>
            </div>
            <div className="absolute mt-0 mb-5 w-full h-[2px] z-0 bg-gray-200"></div>
            {/* ---------------- ROW 3 ---------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-3 items-center relative">

              {/* Number Box */}
              <div className="flex justify-start lg:justify-center relative z-10">
                <div className="w-16 h-20 rounded-xl flex items-center justify-center 
            text-3xl font-bold bg-lime-400 text-black">
                  03
                </div>
              </div>
              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] left-[200px] -translate-y-1/2">
                <div className="w-80 border-dashed border-lime-400 border-b-4"></div>
              </div>
              {/* <div className="justify-center opacity-100 
              lg:opacity-0 lg:hover:opacity-100 transition-opacity duration-300 pt-3 z-20">
                <img
                  src={project3}
                  className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px] rounded-xl 
                  shadow-xl"
                  alt="project"
                />
              </div> */}

              <div
              className='group perspective-1000 z-20 mt-4'
  // className="opacity-100 lg:opacity-0 lg:hover:opacity-100 
  //            transition-opacity duration-300 pt-3 z-20"
>
  <div
    className="transform transition-transform duration-700 
               lg:hover:rotate-x-360"
  >
    <img
      src={project3}
      alt="project"
      className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px]
                 rounded-xl shadow-xl"
    />
  </div>
</div>

              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] right-[390px] -translate-y-1/2">
                <div className="w-100 border-dashed border-lime-400 border-b-4"></div>
              </div>

              <div className="pl-5 z-10 lg:pl-10">
                <h3 className="text-3xl font-bold mb-4">ERP Implementation </h3>

                <p className=" leading-relaxed mb-6">
                  Managing different business functions separately inefficiencies and data silos. Our ERP implementation
                  service integrates finance, HR, supply chain, and customer management.
                </p>
              </div>
            </div>
            <div className="absolute mt-0 mb-5 w-full h-[2px] z-0 bg-gray-200"></div>
            {/* ---------------- ROW 4 ---------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-3 items-center relative">

              {/* Number Box */}
              <div className="flex justify-start lg:justify-center relative z-10">
                <div className="w-16 h-20 rounded-xl flex items-center justify-center 
            text-3xl font-bold bg-lime-400 text-black">
                  04
                </div>
              </div>
              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] left-[200px] -translate-y-1/2">
                <div className="w-80 border-dashed border-lime-400 border-b-4"></div>
              </div>

              {/* <div className="justify-center opacity-100 
              lg:opacity-0 lg:hover:opacity-100 transition-opacity duration-300 pt-3 z-20">
                <img
                  src={project4}
                  className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px] rounded-xl 
                  shadow-xl"
                  alt="project"
                />
              </div> */}

              <div
              className='group perspective-1000 z-20 mt-4'
  // className="opacity-100 lg:opacity-0 lg:hover:opacity-100 
  //            transition-opacity duration-300 pt-3 z-20"
>
  <div
    className="transform transition-transform duration-700 
               lg:hover:rotate-x-360"
  >
    <img
      src={project4}
      alt="project"
      className="w-full max-w-[260px] sm:max-w-[300px] md:max-w-[340px] lg:w-[380px]
                 rounded-xl shadow-xl"
    />
  </div>
</div>

              {/* Dotted Line (Right Side) */}
              <div className="hidden lg:block absolute top-[50%] right-[392px] -translate-y-1/2">
                <div className="w-100 border-dashed border-lime-400 border-b-4"></div>
              </div>
              <div className="pl-5 z-10 lg:pl-10">
                <h3 className="text-3xl font-bold mb-4">Data Analytics Dashboard</h3>

                <p className=" leading-relaxed mb-6">
                  Businesses generate vast amounts of data, but without proper insights,
                  it remains untapped potential.
                  Our data analytics dashboard centralizes visualizes key business.
                </p>


              </div>
            </div>
            <div className="absolute mt-0 mb-5 w-full h-[2px] z-0 bg-gray-200"></div>
          </div>
        </div>




      </section>
      
      {/* <section className='mt-10 mb-8 mx-2'>
        <div className='relative w-full min-h-[520px] 
               bg-cover bg-center rounded-xl px-6 py-1 overflow-hidden'
          style={{
            backgroundImage: "url('../src/assets/images/hero-bg-scaled.png')"
          }}>
          <div className="absolute inset-0 bg-black/70 rounded-xl backdrop-blur-4xl"></div>
          <div className="relative mt-10 z-20 max-w-2xl">
            <div className="px-4 py-1 bg-black/40  backdrop-blur-xl text-white
                rounded-full flex items-center w-[220px] gap-2 mb-2 text-sm sm:text-base">
              <img src={info} className='w-10 h-10 text-lime-400 ' />
              Explore Services
            </div>

            <h1 className='text-3xl sm:text-4xl md:text-4xl lg:text-4xl lg:w-[70%] max-w-full pb-4 text-white mt-2 mb-7 font-bold landing-snug'>
              Effortless IT Integration for Solutions.
            </h1>
          </div>
          <Iconthrowable />
        </div>

      </section> */}

      <section className='mt-00 mb-8 mx-2'> 
       <div className="relative z-20 max-w-2xl mx-auto flex flex-col items-center text-center">
  <h1
    className="
      text-3xl sm:text-4xl md:text-4xl lg:text-4xl
      px-2 pb-1 mt-2 mb-2
       font-bold landing-snug
    "
  >
    225+ Happy Clients
  </h1>

  <div
    className="
      px-4 py-1
       text-sm sm:text-base
      rounded-full
      flex items-center justify-center
      gap-2
      mb-2
    "
  >
    and counting more...
  </div>
</div>

{/* <div className="w-full h-[450px] rounded-xl p-4"> */}
  <USMap />
{/* </div> */}
      </section>
<section className="mt-10 mb-8 px-4 sm:px-6 lg:px-10">
  <div className="max-w-7xl mx-auto">

    {/* HEADER */}
    <div className="relative z-20 max-w-2xl">
      <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
        rounded-full flex items-center w-fit gap-2 mb-3 text-sm sm:text-base">
        <img src={info} className="w-8 h-8 sm:w-10 sm:h-10" />
        Explore Blog
      </div>

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
        Read Latest Blog &amp; News.
      </h1>
    </div>

    {/* GRID */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-10">

      {/* LEFT – FEATURED BLOG */}
      {featured && (
        <div className="lg:col-span-2 rounded-xl overflow-hidden shadow-xl
          transition-all duration-500 group cursor-pointer">

          <img
            src={`${import.meta.env.VITE_BASE_URL}${featured.image}`}
            className="w-full h-[220px] sm:h-[320px] lg:h-[450px] object-cover
              transition-transform duration-700 group-hover:scale-105"
          />

          <div className="p-4 sm:p-6">
            <span className="px-3 py-1 bg-[#d7fe33] text-black font-semibold text-xs rounded-md">
              {featured.categories}
            </span>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-3 leading-snug">
              {featured.title}
            </h2>

            <div
              className="prose prose-invert max-w-none mt-3 text-sm sm:text-base"
              dangerouslySetInnerHTML={{
                __html: getExcerptWithLinks(featured.content, 220),
              }}
            />

            <a className="text-[#d7fe33] mt-4 inline-block text-sm font-medium">
              Read More →
            </a>
          </div>
        </div>
      )}

      {/* RIGHT – RECENT BLOGS */}
      <div className="flex flex-col bg-transparent">
        <h3 className="text-xl sm:text-2xl font-semibold mb-3">
          Recent Blogs
        </h3>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1
          max-h-[420px] sm:max-h-[520px] lg:max-h-[600px]">

          {rest.map((blog) => (
            <div
              key={blog._id}
              className="flex gap-4 rounded-xl p-4 shadow-md"
            >
              <img
                src={`${import.meta.env.VITE_BASE_URL}${blog.image}`}
                className="w-[80px] h-[80px] sm:w-[85px] sm:h-[90px] shadow-md
                  rounded-lg object-cover flex-shrink-0"
              />

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <span className="px-2 py-1 bg-[#d7fe33] text-black font-semibold text-[10px] rounded-md">
                    {blog.categories}
                  </span>

                  <h3 className="text-sm sm:text-base font-semibold leading-snug mt-2">
                    {blog.title}
                  </h3>
                </div>

                <Link
                  to={`/blog/${blog.categorySlug}/${blog.slug}`}
                  className="text-[#d7fe33] text-xs sm:text-sm font-semibold mt-2 inline-block"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  </div>
</section>
<FAQ />
      {/* <InternationalSlider /> */}
      <Footer/>
    </>
  )
}

export default Home
