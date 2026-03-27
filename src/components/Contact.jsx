import React from 'react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-8">Get In <span className="text-gradient">Touch</span></h2>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 glass rounded-lg flex items-center justify-center text-cyan-400 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Visit Us</h4>
                  <p className="text-slate-400">1st Floor, Spogmai Plaza, Main University Rd, near Avon Super Store, University Town, Peshawar, Pakistan</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-lg flex items-center justify-center text-cyan-400">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Call Us</h4>
                  <p className="text-slate-400">+92 91 1234567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-lg flex items-center justify-center text-emerald-400">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">WhatsApp</h4>
                  <a href="#" className="text-emerald-400 hover:underline">Chat with an expert</a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[400px] rounded-2xl overflow-hidden border border-white/10 grayscale contrast-125">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.2796120468925!2d71.484252!3d33.998463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d910debc12e693%3A0xe54d6824968800b7!2sUniversity%20Rd%2C%20Peshawar!5e0!3m2!1sen!2s!4v1700000000000" 
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;