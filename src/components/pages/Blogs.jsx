import React,{useState, useEffect} from 'react';
import Navbar from '../shared/Navbarcommon';
import { useParams, Link } from 'react-router-dom';
import './Blogs.css';
import slugify from "slugify";
import DOMPurify from "dompurify";
import Breadcrumbs from '../shared/Breadcrumbs';
import info from '../../assets/images/icons/info.gif';
import Footer from '../shared/Footer.jsx';

import axios from 'axios';

const Blogs = () => {

  const {category, slug } = useParams();
//   const [blog, setBlog] = useState(null);
// const [recent, setRecent] = useState([]);

  const [featured, setFeatured] = useState(null);
    const [rest, setRest] = useState([]);



 const renderFullRichText = (html) => {
  if (!html) return "";

  // OPTIONAL: auto-link keywords (Software Development etc.)
  const AUTO_LINKS = {
    "Software Development": "/#software-development",
    "Cloud Computing": "/#cloud-computing",
    "Managed IT Services": "/#managed-it-services",
  };

  let processedHtml = html;

  Object.entries(AUTO_LINKS).forEach(([text, url]) => {
    const regex = new RegExp(
      `\\b(${text})\\b(?![^<]*</a>)`,
      "gi"
    );

    processedHtml = processedHtml.replace(
      regex,
      `<a href="${url}" class="auto-link">$1</a>`
    );
  });

  // Sanitize full content
  return DOMPurify.sanitize(processedHtml, {
    ALLOWED_TAGS: [
      "a",
      "p",
      "strong",
      "em",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "ul",
      "ol",
      "li",
      "blockquote",
      "br",
      "img",
    ],
    ALLOWED_ATTR: [
      "href",
      "target",
      "rel",
      "src",
      "alt",
      "class",
    ],
  });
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
 const getDayMonth = (dateString) => {
  if (!dateString) return { day: "", month: "" };

  const date = new Date(dateString);
  return {
    day: date.getDate(),
    month: date.toLocaleString("en-US", { month: "short" }),
  };
};

// ✅ use AFTER definition
const { day, month } = featured ? getDayMonth(featured.createdAt) : {};

  return (
    <>
    <section className="relative bg-cover bg-center rounded-xl top-1 pt-[250px] py-28 overflow-hidden"
  style={{backgroundImage:"url('../../src/assets/images/hero-bg-scaled1.png')"}}>
    <div className='w-75'>
   <Navbar/></div>
    {/* <!-- Wave Background (SVG) --> */}
    {/* <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
      <path fill="currentColor" fillOpacity="0.1" d="M0,160L48,149.3C96,139,192,117,288,112C384,107,480,117,576,133.3C672,149,768,171,864,165.3C960,160,1056,128,1152,122.7C1248,117,1344,139,1392,149.3L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg> */}

    <div className="relative container mx-auto px-6 text-center">
      {featured && (
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">Blogs</h1>
      )}
      {/* <!-- Breadcrumb --> */}
     
<Breadcrumbs blogTitle={featured?.title}/>

    </div>
  </section>

<section className='mt-10 mb-8 px-3 mx-2'>
        <div>
          
          <div className="bg-cover bg-center flex flex-col text-center items-center justify-center relative">
            <div className="px-4 py-1 bg-lime-400/90 backdrop-blur-xl text-black/90 font-bold shadow-md
                rounded-full flex items-center w-[240px] gap-2 mb-2 text-sm sm:text-base">
                        <img src={info} className='w-10 h-10 text-lime-400' />
                        Explore Blog
                      </div>
                      <h1 className='text-2xl lg:text-4xl lg:w-full z-20
                  font-bold text-text leading-snug mb-4'>
              Read Latest Blog &amp; News.
            </h1>
          </div>
          <div className="w-[100%] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-2 py-10">

            {/* LEFT FEATURED BLOG */}
            {featured && (
            <div className="col-span-2 bg-bg rounded-xl overflow-hidden shadow-xl cursor-pointer 
            transition-all duration-500 group">
             <div className='relative'>

              <img src={`${import.meta.env.VITE_BASE_URL}${featured.image}`} className="w-full h-[450px]
               object-cover shadow-xl transition-transform duration-700 ease-in-out transform group-hover:scale-105" />
{featured && (
  <div className="absolute top-4 left-4 bg-bg shadow-md text-white
                  flex flex-col items-center
                  px-4 py-2 rounded-md
                  font-semibold leading-tight">
    <span className="text-2xl">{day}</span>
    <span className="text-sm uppercase tracking-wide">{month}</span>
  </div>
)}


</div>
              <div className="p-6">
                <span className="px-3 py-1 bg-[#d7fe33] text-black text-sm font-semibold rounded-md">
                  {featured.categories}
                </span>

                {/* <p className="text-sm text-gray-400 mt-2"> {featured.author}</p> */}

                <h2 className="text-4xl font-bold text-text mt-3 leading-snug">
                  {featured.title}
                </h2>
         <div
  className="rich-text-content text-text"
  dangerouslySetInnerHTML={{
    __html: renderFullRichText(featured.content),
  }}
/>


                {/* <a className="text-[#d7fe33] mt-4 inline-block text-sm font-medium cursor-pointer">
                  Read More →
                </a> */}
              </div>
            </div>
            )}

            {/* RIGHT BLOG LIST */}
           <div className="flex w-full max-h-[115vh] col-span-1 rounded-xl bg-bg flex-col">
  
  {/* 🔒 Fixed Header */}
  <h3 className="text-3xl font-semibold p-3 text-text dark:text-white ">
    Recent Blogs
  </h3>

  {/* 🔽 Scrollable List Only */}
  <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-6">
    {rest.map((blog) => (
      <div
        key={blog._id}
        className={`flex rounded-xl gap-4 p-4 shadow-md ${
          featured && blog._id === featured._id ? 'opacity-50' : ''
        }`}
      >
        <img
          loading="lazy"
          src={`${import.meta.env.VITE_BASE_URL}${blog.image}`}
          className="w-[90px] h-[90px] rounded-lg object-cover shadow-md"
        />

        <div className="flex flex-col justify-between flex-1">
          <div>
            <span className="px-3 py-1 bg-[#d7fe33] text-black text-sm font-semibold rounded-md">
              {blog.categories}
            </span>

            <h3 className="text-[17px] text-text font-semibold leading-snug mt-2">
              {blog.title}
            </h3>
          </div>

          <Link
            to={`/blog/${blog.categorySlug}/${blog.slug}`}
            className="
              inline-flex items-center justify-center gap-1
              w-full sm:w-[140px] mt-2
              px-1 sm:px-1 py-2 sm:py-1
              rounded-full
               bg-gradient-to-r from-gray-300 to-transparent backdrop-blur-xl font-bold text-text
              shadow-lg
            "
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
      <Footer/>
      </>

  )
}

export default Blogs
