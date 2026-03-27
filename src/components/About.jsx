import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Image Side with Glass Effect */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/20 to-emerald-500/20 blur-2xl rounded-3xl"></div>
          <div className="relative glass p-2 rounded-3xl border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1570126128898-4b9ed89e0ee3?q=80&w=1912" 
              alt="Alam Group Headquarters" 
              className="rounded-2xl w-full h-[500px] object-cover"
            />
          </div>
        </motion.div>

        {/* Text Side */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">Who We Are</h2>
          <h3 className="text-4xl font-bold mb-6 leading-tight">Legacy of Trust, <br/> <span className="text-gradient">Commitment to Quality</span></h3>
          <p className="text-slate-400 mb-8 text-lg">
            Alam Group of Companies has been a cornerstone of industrial excellence in Peshawar. 
            From state-of-the-art infrastructure to sustainable energy, we bridge the gap 
            between traditional values and modern innovation.
          </p>
          
          <ul className="space-y-4">
            {['Global Standards Compliance', 'Eco-Friendly Initiatives', '24/7 Dedicated Support'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="text-emerald-400" size={20} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;