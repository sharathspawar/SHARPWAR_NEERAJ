import React, { useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Authority from './components/Authority';
import Proof from './components/Proof';
import Offerings from './components/Offerings';
import Convert from './components/Convert';
import Footer from './components/Footer';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NutritionPage from './pages/NutritionPage';
import MapperPage from './pages/MapperPage';

const Home = () => (
  <>
    <Hero />
    <Authority />
    <Proof />
    <Offerings />
    <Convert />
  </>
);

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Subtle inertia-like parallax effect for sections
    const sections = gsap.utils.toArray('section');
    sections.forEach((section, i) => {
      gsap.fromTo(section,
        {
          opacity: 0,
          y: 50
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <Router>
      <div ref={containerRef} className="bg-charcoal text-white selection:bg-neon-cyan/30 min-h-screen">
        <div className="bg-grid fixed inset-0 pointer-events-none opacity-20" />

        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nutrition" element={<NutritionPage />} />
            <Route path="/mapper" element={<MapperPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
