import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm py-4' : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-dark-navy text-white flex flex-col items-center justify-center transition-transform group-hover:bg-blue-700">
             <div className="w-6 h-6 border-2 border-white rounded-sm rotate-45"></div>
          </div>
          <span className="font-extrabold text-xl tracking-tight text-dark-navy uppercase">Export Out Of India</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#why-india" className="text-text-gray hover:text-primary-blue transition-colors">Why India</a>
          <a href="#roadmap" className="text-text-gray hover:text-primary-blue transition-colors">Export Process</a>
          <a href="#testimonials" className="text-text-gray hover:text-primary-blue transition-colors">Success Stories</a>
          <a href="#faq" className="text-text-gray hover:text-primary-blue transition-colors">FAQ</a>
        </nav>

        <div className="hidden md:block">
          <a 
            href="#consultation-form"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-dark-navy text-white font-semibold text-sm rounded-2xl flex-none hover:bg-blue-700 transition-colors"
          >
            Book Free Consultation
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-dark-navy"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden">
          <a href="#why-india" onClick={() => setMobileMenuOpen(false)} className="text-dark-navy font-medium text-lg">Why India</a>
          <a href="#roadmap" onClick={() => setMobileMenuOpen(false)} className="text-dark-navy font-medium text-lg">Export Process</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)} className="text-dark-navy font-medium text-lg">Success Stories</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-dark-navy font-medium text-lg">FAQ</a>
        </div>
      )}
    </header>
  );
}
