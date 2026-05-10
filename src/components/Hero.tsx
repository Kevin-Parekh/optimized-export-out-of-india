import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import * as motion from 'motion/react-client';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-br from-white to-blue-50/30">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column (Copy) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DCFCE7] text-[#10B981] text-[12px] font-semibold w-fit">
              Trusted Export & Manufacturing Setup Experts Since 2014
            </div>
            
            <h1 className="text-[40px] leading-[1.1] md:text-[56px] font-extrabold text-dark-navy tracking-tight">
              Start Exporting From India <span className="text-primary-blue">Without The Confusion</span>
            </h1>
            
            <p className="text-lg md:text-[18px] text-text-gray leading-relaxed max-w-[540px]">
              Get expert guidance on manufacturing setup, export compliance, sourcing, logistics, and international business expansion through our free Export Out Of India consultation.
            </p>
            
            <div className="flex items-center gap-4 mt-4">
              <a 
                href="#consultation-form"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-blue text-white font-semibold rounded-2xl hover:bg-[#1D4ED8] hover:-translate-y-[1px] shadow-lg shadow-blue-200 transition-all font-sans"
              >
                Reserve My Free Consultation
              </a>
              <a 
                href="#roadmap"
                className="inline-flex items-center justify-center px-6 py-3 bg-transparent text-dark-navy font-semibold hover:text-primary-blue transition-colors font-sans"
              >
                See Export Process →
              </a>
            </div>

            <div className="grid grid-cols-4 gap-4 mt-10 pt-10 border-t border-slate-200">
              <div className="space-y-1">
                <div className="text-xl font-bold text-dark-navy">10+ Years</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-60 text-dark-navy">Experience</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold text-dark-navy">50+ Projects</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-60 text-dark-navy">Manufacturing</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold text-dark-navy">15+ Countries</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-60 text-dark-navy">Served</div>
              </div>
              <div className="space-y-1">
                <div className="text-xl font-bold text-dark-navy">₹100Cr+</div>
                <div className="text-xs uppercase tracking-wider font-semibold opacity-60 text-dark-navy">Export Value</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Visual) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center lg:col-span-5 before:absolute before:inset-[-120px] before:bg-slate-100/50 before:-z-10 before:rounded-[50px] before:opacity-100"
          >
             <div className="absolute inset-[-120px] opacity-10 pointer-events-none -z-10 hidden lg:block border-slate-200">
                <svg width="100%" height="100%" viewBox="0 0 100 100">
                  <path d="M10,10 L90,10 L90,90 L10,90 Z" fill="none" stroke="#2563EB" strokeWidth="0.5" strokeDasharray="2,2"/>
                </svg>
             </div>
             
             <div className="relative w-full aspect-square md:aspect-auto md:h-full max-w-lg mx-auto bg-white rounded-2xl p-4 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] border border-[rgba(226,232,240,0.8)] flex flex-col">
                {/* Simulated UI for Dashboard Feel */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                  <div className="flex gap-2 items-center">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <p className="text-xs font-semibold text-text-gray uppercase tracking-wider">Global Export Dashboard</p>
                </div>
                
                <div className="flex-1 bg-gray-50 rounded-xl overflow-hidden relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1586528116311-ad8ed7c1590f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Shipping Logistics Containers"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Floating Analytics Card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-xl border border-white/50">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-success-green/10 rounded-full flex items-center justify-center text-success-green">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-text-gray">Shipment Status</p>
                          <p className="text-lg font-bold text-dark-navy">Cleared Customs</p>
                        </div>
                     </div>
                  </div>
                </div>
             </div>
             
             {/* Decorative UI elements floating */}
             <div className="absolute top-1/4 -left-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100 animate-bounce" style={{ animationDuration: '4s' }}>
                <p className="text-xs font-semibold text-text-gray mb-1">Target Market</p>
                <div className="flex items-center gap-2">
                  <span className="text-xl">🇺🇸</span>
                  <span className="font-bold text-dark-navy">United States</span>
                </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
