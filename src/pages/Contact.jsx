import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Globe } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle submission logic or fallback to mailto
    window.location.href = 'mailto:aastu.ai.and.robotics.club@gmail.com';
  };

  return (
    <div className="min-h-screen bg-[#000814] text-white pt-32 pb-20 px-6 overflow-hidden relative">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="font-['Orbitron'] text-4xl md:text-6xl font-black tracking-tighter mb-4">
            ESTABLISH <span className="text-orange-500 text-glow-orange">CONTACT</span>
          </h1>
          <p className="font-light text-blue-100/60 max-w-xl mx-auto tracking-widest uppercase text-xs">
            Direct transmission line to the AI & Robotics Innovation Club
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT SIDE: INFO NODES */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { icon: <Mail />, label: "Email", val: "aastu.ai.and.robotics.club@gmail.com", desc: "For official inquiries" },
              { icon: <MapPin />, label: "Location", val: "Block 78, third floor", desc: "AASTU Campus, Addis Ababa" },
              { icon: <Globe />, label: "Social", val: "@aastu_ai_and_robotics_club", desc: "Follow our daily builds" }
            ].map((node, i) => (
              <div key={i} className="group p-6 bg-white/5 border-l-2 border-orange-500/30 hover:border-orange-500 hover:bg-white/10 transition-all backdrop-blur-md">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-500/10 text-orange-500 rounded-lg group-hover:scale-110 transition-transform">
                    {node.icon}
                  </div>
                  <div>
                    <h4 className="font-['Orbitron'] text-xs tracking-widest text-orange-500 mb-1">{node.label}</h4>
                    <p className="text-lg font-bold text-white mb-1">{node.val}</p>
                    <p className="text-sm text-gray-500">{node.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* RIGHT SIDE: THE TRANSMISSION FORM */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            {/* Form Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-blue-600 rounded-2xl blur opacity-20"></div>
            
            <form onSubmit={handleSubmit} className="relative bg-[#000814] border border-white/10 p-8 md:p-10 rounded-2xl space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-['Orbitron'] text-[10px] tracking-[0.2em] text-gray-400">OPERATOR NAME</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all text-white"
                    placeholder="Enter Name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-['Orbitron'] text-[10px] tracking-[0.2em] text-gray-400">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all text-white"
                    placeholder="operator@network.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-['Orbitron'] text-[10px] tracking-[0.2em] text-gray-400">MESSAGE PACKET</label>
                <textarea 
                  rows={4} 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-all text-white resize-none"
                  placeholder="Type your message here..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full group relative flex items-center justify-center gap-3 bg-orange-600 hover:bg-orange-500 py-4 rounded-lg overflow-hidden transition-all shadow-[0_0_20px_rgba(255,140,0,0.3)] cursor-pointer"
              >
                <span className="font-['Orbitron'] font-bold tracking-[0.3em] z-10">SEND MESSAGE</span>
                <Send size={18} className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform z-10" />
                
                {/* Button Hover Animation Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;