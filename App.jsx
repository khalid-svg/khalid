import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Menu } from 'lucide-react';

import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

// --- PRESET C CONSTANTS ---
const BRAND_NAME = "WAYM";
const HERO_P1 = "Direct the";
const HERO_P2 = "System.";
const PURPOSE = "We help builders build different systems for your AI agent.";
const CTA_TEXT = "Get Started";

function Navbar() {
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 w-[90%] max-w-4xl ${isScrolled
          ? 'bg-brand-bg/80 backdrop-blur-xl border border-brand-dark/10 shadow-lg'
          : 'bg-transparent text-brand-bg'
        }`}
    >
      <div className={`text-xl font-bold tracking-tight font-sans ${isScrolled ? 'text-brand-dark' : 'text-brand-bg'}`}>
        {BRAND_NAME}
      </div>

      <div className="hidden md:flex items-center gap-8">
        {['Features', 'Philosophy', 'Protocol', 'Pricing'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium hover:opacity-70 transition-opacity ${isScrolled ? 'text-brand-dark' : 'text-brand-bg'}`}>
            {item}
          </a>
        ))}
      </div>

      <button className={`magnetic-btn hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold transition-colors ${isScrolled ? 'bg-brand-accent text-brand-bg hover:bg-brand-dark' : 'bg-brand-bg text-brand-dark hover:bg-brand-accent hover:text-brand-bg'
        }`}>
        {CTA_TEXT}
      </button>

      <button className="md:hidden">
        <Menu className={isScrolled ? 'text-brand-dark' : 'text-brand-bg'} />
      </button>
    </nav>
  );
}

function Hero() {
  const heroRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2
      });
      gsap.from(".hero-cta", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.8
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden flex flex-col justify-end pb-24 px-6 md:px-16" >
      {/* Background Image matching Preset C (Brutalist Signal: concrete, brutalist architecture) */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
          alt="Brutalist Architecture"
          className="w-full h-full object-cover"
        />
        {/* primary-to-black gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-brand-dark/20 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-5xl" ref={textRef}>
        <h1 className="flex flex-col gap-1 text-brand-bg mb-6">
          <span className="hero-line font-sans font-bold text-5xl md:text-7xl tracking-tighter uppercase">
            {HERO_P1}
          </span>
          <span className="hero-line font-serif italic text-7xl md:text-9xl leading-none text-brand-accent pr-10">
            {HERO_P2}
          </span>
        </h1>
        <p className="hero-line text-brand-bg max-w-xl text-lg md:text-xl font-mono mb-10 leading-relaxed font-bold">
          {PURPOSE}
        </p>
        <div className="hero-cta">
          <button className="magnetic-btn bg-brand-accent text-brand-bg px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:bg-brand-bg hover:text-brand-dark group">
            {CTA_TEXT}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="w-full min-h-screen bg-brand-bg text-brand-dark relative selection:bg-brand-accent selection:text-brand-bg">
      <div className="noise-overlay" />
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;
