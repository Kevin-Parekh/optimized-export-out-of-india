import React from 'react';
import { Check } from 'lucide-react';
import * as motion from 'motion/react-client';

const points = [
  "Export experience since 2014",
  "International shipping expertise",
  "Manufacturing setup guidance",
  "Marketplace growth support",
  "Compliance understanding",
  "Global logistics network"
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[32px] md:text-[40px] font-extrabold text-dark-navy tracking-tight mb-8">
              Why Businesses Trust Us
            </h2>
            
            <div className="grid gap-4 mb-10">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-success-green/10 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-success-green" />
                  </div>
                  <span className="text-lg text-dark-navy font-semibold">{point}</span>
                </div>
              ))}
            </div>

            <a 
                href="#consultation-form"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-blue text-white font-semibold text-[16px] rounded-2xl hover:bg-[#1D4ED8] shadow-lg shadow-blue-200 hover:-translate-y-[1px] transition-all"
              >
                Start Your Journey
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {/* Stats Cards */}
            <div className="bg-white p-8 rounded-2xl flex flex-col justify-center border border-[rgba(226,232,240,0.8)] h-[200px] mt-12 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)]">
              <span className="text-[48px] font-extrabold tracking-tighter text-primary-blue mb-2">10+</span>
              <span className="text-text-gray font-semibold uppercase tracking-wider text-sm">Years Experience</span>
            </div>
            
            <div className="bg-dark-navy p-8 rounded-2xl flex flex-col justify-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] h-[200px]">
              <span className="text-[48px] font-extrabold tracking-tighter text-white mb-2">50+</span>
              <span className="text-gray-400 font-semibold uppercase tracking-wider text-sm">Manufacturing Projects</span>
            </div>

            <div className="bg-dark-navy p-8 rounded-2xl flex flex-col justify-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] h-[200px] mt-[-48px]">
              <span className="text-[48px] font-extrabold tracking-tighter text-white mb-2">15+</span>
              <span className="text-gray-400 font-semibold uppercase tracking-wider text-sm">Countries Served</span>
            </div>

             <div className="bg-white p-8 rounded-2xl flex flex-col justify-center border border-[rgba(226,232,240,0.8)] h-[200px] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)]">
              <span className="text-[40px] font-extrabold tracking-tighter text-success-green mb-2">₹100Cr+</span>
              <span className="text-text-gray font-semibold uppercase tracking-wider text-sm">Export Value</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
