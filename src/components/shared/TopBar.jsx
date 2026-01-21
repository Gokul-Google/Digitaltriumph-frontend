import React from 'react'
import './TopBar.css';
import {Link} from 'react-router-dom'
import {Mail, Phone, Map} from 'lucide-react';

const TopBar = () => {
  return (
    <>
   <div className="w-full fixed left-0 z-50 top-3 bg-gray-900/40 backdrop-blur-xl rounded-xl text-white py-2">
  <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">

    {/* Left side */}
    <div className="flex items-center gap-6">
      <Link to={{pathname: "mailto:contact@digitaltriumph.in"}} target='_blank' className="flex items-center gap-2 hover:text-lime-400">
        <Mail className="w-4 h-4 text-lime-400" />
        contact@digitaltriumph.in
      </Link>

      <Link to={{pathname:'tel:91 44 3557 5582'}} target='_blank' className="flex items-center gap-2 hover:text-lime-400">
        <Phone className="w-4 h-4 text-lime-400" />
        +91 44 3557 5582
      </Link>
    </div>

    {/* Right side */}
    <div>
      <Link to={{pathname:"https://maps.app.goo.gl/B5nfQjMxvJsPav289"}} target='_blank' className="flex items-center gap-2 hover:text-lime-400">
        <Map className="w-4 h-4 text-lime-400" />
        Digital Triumph Private Limited
      </Link>
    </div>

  </div>
</div>
   
    </>
  )
}

export default TopBar
