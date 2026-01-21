import React,{useEffect} from 'react'
import './Footer.css';
import { section } from 'framer-motion/client';
import {Link} from 'react-router-dom';
import { HashLink } from "react-router-hash-link";
import {Bell} from 'lucide-react';
import { useLocation } from "react-router-dom";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { Lightbulb, MapPin, Mail, Phone, ChartBar } from 'lucide-react';

const Footer = () => {
// const handleHashNav = (tab) => {
//   setActivetab(tab);

//   requestAnimationFrame(() => {
//     const el = document.getElementById(tab);
//     el?.scrollIntoView({ behavior: "smooth", block: "start" });
//   });
// };
  const socials = [
      
      {
        icon: <FaLinkedinIn />,
        link: "https://www.linkedin.com/company/digital-triumph-private-limited/",
        label: "LinkedIn",
      },
      {
        icon: <FaInstagram />,
        link: "https://www.instagram.com/digital_triumph/",
        label: "Instagram",
      },
      {
        icon: <FaFacebookF />,
        link: "https://www.facebook.com/digitaltriumph.in",
        label: "Facebook",
      },
    ];

  return (
    <>
    <section
  className="relative bg-cover bg-center rounded-xl overflow-hidden px-6 py-5 text-white mx-2"
  style={{ backgroundImage: "url('../../src/assets/images/hero-footer.png')" }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/10 backdrop-blur-3xl"></div>

  {/* Footer Grid */}
  <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12
   px-4 py-2">

  {/* Subscribe */}
  <div className="flex flex-col gap-5">
    <h1 className="text-2xl sm:text-3xl font-semibold leading-tight mb-6">Subscribe to Our Newsletter</h1>
    <div className="relative w-full max-w-sm">
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full h-11 px-4 pr-12 rounded-md bg-gray-800 border border-gray-700 
                   focus:outline-none focus:ring-2 focus:ring-lime-500 text-sm text-white"
      />
      <Bell className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 p-2 bg-gray-700 text-yellow-400 rounded-r-md cursor-pointer"/>
    </div>
  </div>

  {/* Services */}
  <div className="flex flex-col gap-4">
    <h4 className="text-3xl font-semibold mb-4">Services</h4>
    <ul className="space-y-2 text-lg text-gray-300">
      <li><Link to="/service" className="hover:text-lime-600">It Service</Link></li>
      {/* <li><Link to="/team" className="hover:text-lime-600">Team</Link></li> */}
      <li><Link to="/business" className="hover:text-lime-600">Business</Link></li>
      <li><Link to="/hrsolution" className="hover:text-lime-600">Hr Solution</Link></li>
      <li><Link to="/portfolio"  className="hover:text-lime-600">Projects</Link></li>
    </ul>
  </div>

  {/* Resources */}
  <div className="flex flex-col gap-4">
    <h4 className="text-3xl font-semibold mb-4">Resources</h4>
    <ul className="space-y-2 text-lg text-gray-300">
      <li><Link to="/contactus" className="hover:text-lime-600">Contact Us</Link></li>
      <li><Link to="/careers" className="hover:text-lime-600">Careers</Link></li>
      <li><Link to="/blog" className="hover:text-lime-600">Blogs</Link></li>
      {/* <li><Link to="/" className="hover:text-lime-600">News</Link></li>
      <li><Link to="/" className="hover:text-lime-600">Feedback</Link></li> */}
    </ul>
  </div>

  {/* Follow Us / Contact */}
  <div className="flex flex-col gap-6">
    <div>
      <h4 className="text-3xl font-semibold mb-4">Follow Us</h4>
      <div className="flex gap-2 ">
        {socials.map((item, i) => (
          <Link
            key={i}
            to={item.link}
            target='_blank'
            aira-label={item.label}
            className="w-10 h-10 bg-gray-900/80 hover:bg-lime-400 hover:text-black 
                       transition text-white rounded-full flex items-center justify-center cursor-pointer"
          >
            {item.icon}
          </Link>
        ))}
      </div>
    </div>

    <div>
      <h4 className="text-3xl font-semibold mb-4">Any Queries?</h4>
      <Link to={{ pathname: "mailto:contact@digitaltriumph.in" }} target="_blank">
        <div className="flex items-center p-2 gap-2">
          <Mail className="text-lime-400" /> contact@digitaltriumph.in
        </div>
      </Link>
      <Link to={{ pathname: "tel:918122480510" }} target="_blank">
        <div className="flex items-center p-2 gap-2">
          <Phone className="text-lime-400" /> +91 81224 80510
        </div>
      </Link>
      <Link to={{ pathname: "tel:919445237055" }} target="_blank">
        <div className="flex items-center p-2 gap-2">
          <Phone className="text-lime-400" /> +91 94452 37055
        </div>
      </Link>
    </div>
  </div>

</div>


  <hr className="relative border-gray-700 my-5" />

  <footer className="relative w-full text-gray-300 text-center">
    <p>© {new Date().getFullYear()} Digital Triumph. All rights reserved.</p>
  </footer>
</section>

    </>
  )
}

export default Footer
