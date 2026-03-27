import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with animated gradient blobs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Innovating The <br />
            <span className="text-gradient">Future Of Industry</span>
          </h1>
          <p className="text-lg text-slate-400 mb-8 max-w-lg">
            Alam Group of Companies delivers world-class solutions across diverse sectors, 
            driven by excellence and a commitment to global standards.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-2">
              Explore Projects <ArrowRight size={18} />
            </button>
            <button className="flex items-center gap-2 px-8 py-3 font-semibold hover:text-cyan-400 transition-colors">
              <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                <Play size={16} fill="currentColor" />
              </span>
              Watch Video
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070" 
              alt="Corporate Building" 
              className="w-full h-[500px] object-cover"
            />
          </div>
          {/* Decorative glass card */}
          <div className="absolute -bottom-6 -left-6 glass p-6 rounded-xl hidden lg:block z-20">
            <p className="text-cyan-400 font-bold text-3xl">25+</p>
            <p className="text-sm text-slate-300">Years of Excellence</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;