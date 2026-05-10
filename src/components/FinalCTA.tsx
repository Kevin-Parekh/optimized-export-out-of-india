import React from 'react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-dark-navy text-center px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-[40px] md:text-[56px] font-extrabold text-white tracking-tight mb-6 leading-tight">
          Start Your Export Journey Today
        </h2>
        <p className="text-xl text-gray-400 font-medium mb-10 max-w-2xl mx-auto">
          Get expert export guidance from a team that understands manufacturing, sourcing, logistics, and international business.
        </p>
        <a 
          href="#consultation-form"
          className="inline-flex items-center justify-center px-10 py-5 bg-primary-blue text-white font-bold text-[18px] rounded-2xl hover:bg-[#1D4ED8] shadow-[0_10px_25px_-5px_rgba(37,99,235,0.2)] hover:-translate-y-[1px] transition-all"
        >
          Book Free Export Consultation
        </a>
      </div>
    </section>
  );
}
