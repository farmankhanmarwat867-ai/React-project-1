import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  { title: "Spogmai Plaza", category: "Real Estate", img: "https://images.unsplash.com/photo-1449156001511-5359e7b336c7?q=80&w=2070" },
  { title: "Solar Grid Alpha", category: "Energy", img: "https://images.unsplash.com/photo-1509391366360-fe5bb65858bb?q=80&w=2070" },
  { title: "Logistics Hub", category: "Supply Chain", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070" },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h3 className="text-4xl font-bold">Featured <span className="text-gradient">Projects</span></h3>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -10 }}
            className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer"
          >
            <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
              <p className="text-cyan-400 text-sm font-medium">{project.category}</p>
              <h4 className="text-xl font-bold flex items-center justify-between">
                {project.title} <ExternalLink size={18} />
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;