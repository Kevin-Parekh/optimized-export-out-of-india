import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import WhatYouWillLearn from './components/WhatYouWillLearn';
import WhyFail from './components/WhyFail';
import Roadmap from './components/Roadmap';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import MainCTA from './components/MainCTA';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background-gray font-sans text-dark-navy antialiased">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <WhatYouWillLearn />
        <WhyFail />
        <Roadmap />
        <Testimonials />
        <WhyChooseUs />
        <MainCTA />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden z-50">
        <a 
          href="#consultation-form"
          className="block w-full py-3 px-6 text-center text-white bg-primary-blue hover:bg-blue-700 rounded-xl font-semibold text-base transition-colors"
        >
          Book Free Consultation
        </a>
      </div>
    </div>
  );
}
