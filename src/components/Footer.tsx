import React from 'react';
import { Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1 */}
          <div className="md:pr-8">
            <a href="#" className="flex items-center gap-2 mb-6 text-dark-navy group">
               <div className="w-8 h-8 rounded-lg bg-dark-navy text-white flex flex-col items-center justify-center transition-transform group-hover:bg-blue-700">
                  <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45"></div>
               </div>
               <span className="font-extrabold text-lg tracking-tight uppercase">Export Out Of India</span>
            </a>
            <p className="text-text-gray font-medium text-sm leading-relaxed mb-6">
              Your premium partner for manufacturing, sourcing, and exporting globally from India. Simplifying global trade since 2014.
            </p>
            <div className="text-sm font-semibold text-dark-navy">
              <a href="mailto:hello@exportoutofindia.com" className="hover:text-primary-blue transition-colors">hello@exportoutofindia.com</a>
            </div>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-bold text-dark-navy mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium text-text-gray">
              <li><a href="#why-india" className="hover:text-primary-blue transition-colors">Why India</a></li>
              <li><a href="#roadmap" className="hover:text-primary-blue transition-colors">Export Process</a></li>
              <li><a href="#testimonials" className="hover:text-primary-blue transition-colors">Success Stories</a></li>
              <li><a href="#faq" className="hover:text-primary-blue transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-bold text-dark-navy mb-6">Services</h4>
            <ul className="space-y-4 text-sm font-medium text-text-gray">
              <li><a href="#" className="hover:text-primary-blue transition-colors">Manufacturing Setup</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Product Sourcing</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Export Compliance</a></li>
              <li><a href="#" className="hover:text-primary-blue transition-colors">Logistics Management</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-bold text-dark-navy mb-6">Newsletter</h4>
            <p className="text-text-gray font-medium text-sm leading-relaxed mb-4">
              Get the latest export strategies and Indian manufacturing insights.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium text-dark-navy"
              />
              <button 
                type="submit"
                className="px-5 py-3 bg-primary-blue text-white font-semibold text-sm rounded-xl hover:bg-[#1D4ED8] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-gray text-sm font-medium">
            © {new Date().getFullYear()} Export Out Of India. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-text-gray">
            <a href="#" className="hover:text-dark-navy transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-dark-navy transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
