import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

const services = [
  { icon: <Building2 />, title: 'Real Estate', desc: 'Developing premium commercial and residential properties across Pakistan.' },
  { icon: <ShieldCheck />, title: 'Logistics', desc: 'Secure and efficient global supply chain solutions tailored to your needs.' },
  { icon: <Zap />, title: 'Energy Solutions', desc: 'Sustainable and renewable energy infrastructure for a greener tomorrow.' },
  { icon: <BarChart3 />, title: 'Investment', desc: 'Strategic capital management and high-yield investment portfolios.' },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <h3 className="text-4xl font-bold">Comprehensive Solutions</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl border-white/5 hover:border-cyan-500/50 transition-colors group"
            >
              <div className="w-14 h-14 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 mb-6 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                {React.cloneElement(service.icon, { size: 28 })}
              </div>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;