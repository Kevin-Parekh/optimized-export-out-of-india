import React from 'react';
import { AlertCircle, Target } from 'lucide-react';
import * as motion from 'motion/react-client';

const painPoints = [
  "Wrong suppliers",
  "Bad documentation",
  "Logistics delays",
  "Customs issues",
  "Product compliance problems",
  "Poor packaging",
  "No export roadmap"
];

export default function WhyFail() {
  return (
    <section className="py-24 md:py-32 bg-dark-navy text-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-blue/10 rounded-full blur-[100px] pointer-events-none -mr-96 -mt-96" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-[32px] md:text-[40px] font-extrabold tracking-tight mb-6 leading-tight">
              Why Most Businesses Fail In Export
            </h2>
            <p className="text-lg text-gray-400 font-medium leading-relaxed max-w-lg mb-10">
              Most businesses lose time and money because they do not understand the export process correctly. It takes one mistake in documentation or one unreliable supplier to ruin a shipment.
            </p>

            <div className="bg-gradient-to-br from-blue-600 to-primary-blue p-8 rounded-2xl shadow-xl">
               <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                 <Target className="text-white w-6 h-6" />
               </div>
               <h3 className="text-xl font-bold mb-3 text-white">The Solution</h3>
               <p className="text-blue-50 font-medium">
                 "We help businesses avoid costly export mistakes with practical guidance and a step-by-step verified framework."
               </p>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {painPoints.map((point, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                  <AlertCircle className="text-red-400 w-5 h-5" />
                </div>
                <span className="font-semibold text-gray-200">{point}</span>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
