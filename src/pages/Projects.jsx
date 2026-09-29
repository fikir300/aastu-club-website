import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award} from 'lucide-react';

const Projects = () => {
  const projectList = [
    {
      title: "VEX Robotics Team Ethel",
      category: "Robotics and AI",
      description: "A robot that is both autonomous and remote-controlled, designed for the 2025/26 VEX V5 Competition.",
      tech: ["Python", "VEX V5", "AI"],
      status: "Completed",
      githubUrl: "https://github.com/fikir300/Ethel", 
      accomplishments: [
        "1st Place: Pan African VEX Push Back Competition (Addis Ababa Science Museum)",
        "Excellence Award: Pan African VEX Tournament"
      ]
    },
    {
      title: "VEX Robotics Team Moa",
      category: "Robotics and AI",
      description: "A specialized robot designed for high-precision autonomous movement in competition environments.",
      tech: ["Python", "VEX V5", "AI"],
      status: "Completed",
      githubUrl: "https://github.com/fikir300/Moa",
      accomplishments: [
        "Design Award: 2025/26 Pan African VEX Push Back Competition"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#000814] pt-32 pb-20 px-6 font-['Space_Grotesk']">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 border-l-4 border-orange-500 pl-6">
          <h1 className="font-['Orbitron'] text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">
            Our <span className="text-orange-500 text-glow-orange">Projects</span>
          </h1>
          <p className="font-['Orbitron'] text-blue-400 text-xs tracking-[0.3em] mt-2 uppercase">
            Celebrating Excellence at AASTU
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projectList.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-8 hover:bg-white/[0.08] transition-all group relative flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl group-hover:bg-orange-500/20 transition-all"></div>
              
              <div>
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-['Orbitron'] tracking-[0.2em] text-orange-500 border border-orange-500/30 px-3 py-1 uppercase">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-['Orbitron'] text-blue-400 uppercase tracking-widest italic">
                    {project.status}
                  </span>
                </div>

                <h3 className="font-['Orbitron'] text-2xl font-bold text-white mb-4 tracking-wide group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="mb-8">
                  <h4 className="text-blue-400 font-['Orbitron'] text-[10px] tracking-widest uppercase mb-3 flex items-center gap-2">
                    <Trophy size={14} /> Major Achievements
                  </h4>
                  <ul className="space-y-3">
                    {project.accomplishments.map((award, index) => (
                      <li key={index} className="text-orange-200 text-xs leading-relaxed flex gap-2 italic">
                        <Award size={14} className="text-orange-500 shrink-0" />
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-[9px] font-['Orbitron'] bg-blue-900/30 text-blue-200 px-2 py-1 border border-blue-500/20 uppercase">
                      {t}
                    </span>
                  ))}
                </div>

                {/* External GitHub Link */}
                <a 
                  href={project.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-['Orbitron'] text-[10px] tracking-widest text-white group-hover:gap-3 transition-all uppercase cursor-pointer hover:text-orange-500"
                >
<svg 
  className="w-4 h-4 text-orange-500 fill-current" 
  viewBox="0 0 24 24"
>
  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
</svg>                  VIEW REPOSITORY
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;