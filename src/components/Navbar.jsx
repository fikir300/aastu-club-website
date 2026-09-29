import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-[#000814]/80 backdrop-blur-xl border-b border-blue-500/20">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-4 group">
        <div className="relative">
          {/* Electric Orange Glow */}
          <div className="absolute -inset-1.5 bg-orange-500 rounded-xl blur-md opacity-40 group-hover:opacity-80 transition duration-500"></div>
          
          {/* Logo Container */}
          <div className="relative h-14 w-14 rounded-xl overflow-hidden border-2 border-white bg-white shadow-xl flex items-center justify-center">
            <img 
              src={logo} 
              alt="Logo" 
              className="w-full h-full object-contain scale-[1.9]" 
            />
          </div>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="flex gap-8 items-center font-['Orbitron'] text-[10px] tracking-widest uppercase">
        <Link to="/" className="text-white hover:text-orange-500 transition-colors">
          Home
        </Link>
        <Link 
          to="/contact" 
          className="px-6 py-2 bg-transparent border border-orange-500/40 text-white rounded-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 shadow-[0_0_15px_rgba(255,165,0,0.2)]"
        >
          Contact Us
        </Link>
      </div>

    </div>
  </nav>
);

export default Navbar;