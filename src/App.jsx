import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
// Note: You can easily duplicate Service card logic for About/Projects/Testimonials

function App() {
  return (
    <div className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      <footer className="py-12 border-t border-white/5 glass">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>© 2026 Alam Group Of Companies. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
