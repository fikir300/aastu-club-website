import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Cpu, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.jpg'; 

const Home = () => {
  return (
    <div className="min-h-screen bg-[#000814]">
      {/* HERO SECTION - The "Half Page" with Background Image */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden pt-20">
        
        {/* The Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-70" 
          />
          {/* Electric Fade Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000814]/20 to-[#000814]"></div>
          
          {/* Blue tint */}
          <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
        </div>

        {/* Content Layer */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
        >
          <h1 className="font-['Exo'] text-5xl md:text-8xl font-black mb-4 tracking-tighter text-white">
            AI & ROBOTICS
          </h1>
          <h2 className="font-['Exo'] text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-white to-orange-600 mb-8">
            INNOVATION CLUB
          </h2>
          
          <p className="max-w-2xl mx-auto text-blue-100/80 text-sm md:text-lg mb-10 font-light tracking-wide p-4 rounded-lg inline-block uppercase">
            ON ADDIS ABABA SCIENCE AND TECHNOLOGY UNIVERSITY CAMPUS
          </p>

          <div className="flex justify-center gap-4">
            {/* Styled Link directly instead of nesting a <button> inside <Link> */}
            <Link 
              to="/projects"
              className="inline-block font-['Orbitron'] px-10 py-4 bg-orange-500 rounded-xl text-white font-bold tracking-[0.2em] hover:bg-orange-600 hover:shadow-[0_0_30px_rgba(255,140,0,0.5)] transition-all cursor-pointer"
            >
              EXPLORE OUR PROJECTS
            </Link> 
          </div>
        </motion.div>
      </section>

      {/* BOTTOM HALF - SOLID BLUE-BLACK SECTION */}
      <section className="relative py-24 px-6 max-w-7xl mx-auto z-10">
        <div className="text-center mb-16">
          <h3 className="font-['Orbitron'] text-2xl font-bold text-white tracking-[0.3em] uppercase mb-2">Our Specialization</h3>
          <div className="h-1 w-20 bg-orange-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Cpu className="w-8 h-8" />, title: "Neural Nets", desc: "Building brain-inspired algorithms." },
            { icon: <Zap className="w-8 h-8" />, title: "Automation", desc: "Making hardware move with intelligence." },
            { icon: <Share2 className="w-8 h-8" />, title: "Swarm AI", desc: "Coordinating multiple robotic systems." }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -10 }}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-orange-500/50 transition-all group"
            >
              <div className="text-orange-500 mb-6 group-hover:scale-110 transition-transform flex justify-center md:justify-start">
                {item.icon}
              </div>
              <h3 className="font-['Orbitron'] text-lg font-bold mb-3 tracking-wider text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;