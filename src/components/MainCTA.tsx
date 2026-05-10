import React, { useState } from 'react';
import * as motion from 'motion/react-client';

export default function MainCTA() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="consultation-form" className="py-24 md:py-32 bg-gradient-to-br from-blue-600 to-primary-blue relative overflow-hidden">
      {/* Abstract Backgrounds */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white/5 backdrop-blur-md rounded-[32px] border border-white/10 p-8 md:p-12 shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="text-white">
              <h2 className="text-[36px] md:text-[48px] font-extrabold tracking-tight mb-6 leading-tight">
                Ready To Start Exporting From India?
              </h2>
              <p className="text-xl text-blue-100 font-medium leading-relaxed mb-8">
                Book your free consultation and get a practical roadmap tailored for your business. Stop guessing and start shipping globally.
              </p>
              
              <div className="space-y-6">
                 <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">1</div>
                    <div>
                      <h4 className="font-bold text-lg">Discuss Your Goals</h4>
                      <p className="text-blue-100/80">Share your vision and what you want to achieve.</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">2</div>
                    <div>
                      <h4 className="font-bold text-lg">Identify Roadblocks</h4>
                      <p className="text-blue-100/80">We'll find the hidden pitfalls in your current setup.</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-1">3</div>
                    <div>
                      <h4 className="font-bold text-lg">Get A Custom Plan</h4>
                      <p className="text-blue-100/80">Walk away with actionable steps to start exporting.</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] border border-[rgba(226,232,240,0.8)] relative z-10 w-full xl:w-11/12 xl:mx-auto">
              {submitted ? (
                <div className="text-center py-12">
                   <div className="w-20 h-20 bg-success-green/10 text-success-green rounded-full flex items-center justify-center mx-auto mb-6">
                     <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                   </div>
                   <h3 className="text-2xl font-bold text-dark-navy mb-2">Request Received!</h3>
                   <p className="text-text-gray font-medium">Our team will contact you shortly to schedule your consultation.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">Full Name</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">Business Name</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="Acme Corp" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">Email Address</label>
                      <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">Phone Number</label>
                      <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">Country</label>
                        <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none">
                          <option value="">Select Country</option>
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AE">UAE</option>
                          <option value="AU">Australia</option>
                          <option value="CA">Canada</option>
                          <option value="OTHER">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase font-bold text-slate-400 mb-1">What Do You Want To Export?</label>
                        <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none">
                          <option value="">Select industry...</option>
                          <option value="Textiles">Textiles & Apparel</option>
                          <option value="Equipment">Industrial Equipment</option>
                          <option value="Chemicals">Organic Chemicals</option>
                          <option value="Agro">Agro Products</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                  </div>
                  
                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full bg-primary-blue text-white font-bold py-4 rounded-xl shadow-xl shadow-blue-500/20 hover:bg-blue-700 transition-all text-base flex justify-center items-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      "Reserve My Free Consultation"
                    )}
                  </button>
                  <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-medium mt-4">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"/>
                    </svg>
                    100% Secure & Private Consultation
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
