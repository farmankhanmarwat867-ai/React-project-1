import React from "react";
import { Facebook, Linkedin, Twitter, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Globe className="text-cyan-500" size={28} />
            <span className="text-xl font-bold uppercase tracking-widest">
              Alam Group
            </span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Pioneering industrial solutions in Peshawar and beyond. Building a
            sustainable future through excellence.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>
              <a href="#home" className="hover:text-cyan-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-cyan-400 transition-colors"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#services"
                className="hover:text-cyan-400 transition-colors"
              >
                Services
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Career
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Follow Us</h4>
          <div className="flex gap-4">
            {[Facebook, Linkedin, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-cyan-500 transition-all"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="text-center text-slate-600 text-xs border-t border-white/5 pt-8">
        © 2026 Alam Group Of Companies. All Rights Reserved. Designed for
        Excellence.
      </div>
    </footer>
  );
};

export default Footer;
