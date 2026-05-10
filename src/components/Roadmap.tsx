import React from 'react';
import * as motion from 'motion/react-client';

const steps = [
  { id: 1, title: "Business Registration", desc: "Setting up the right entity and obtaining your Import Export Code (IEC)." },
  { id: 2, title: "Product Selection & Sourcing", desc: "Identifying high-demand products and viable profit margins." },
  { id: 3, title: "Factory & Vendor Setup", desc: "Verifying manufacturers and securing production capacity." },
  { id: 4, title: "Compliance & Documentation", desc: "Ensuring your goods will naturally clear customs at the destination." },
  { id: 5, title: "Packaging & Branding", desc: "Protecting goods internationally and presenting a premium brand." },
  { id: 6, title: "International Shipping", desc: "Comparing freight forwarders and managing incoterms securely." },
  { id: 7, title: "Marketplace Expansion", desc: "Scaling across Amazon Global, Shopify, and B2B buyers." },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[36px] font-extrabold text-dark-navy tracking-tight mb-6">
            Your Step-By-Step Export Roadmap
          </h2>
          <p className="text-lg text-text-gray font-medium">
            We've distilled 10+ years of export experience into a repeatable, safe framework.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line Line */}
          <div className="absolute left-[28px] top-4 bottom-4 w-0.5 bg-gray-100 hidden md:block" />

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col md:flex-row gap-6 md:gap-10 group"
              >
                <div className="flex items-center md:items-start gap-4 z-10 shrink-0">
                  <div className="w-14 h-14 rounded-full bg-background-gray border-[4px] border-white text-primary-blue flex items-center justify-center font-bold text-lg shadow-sm group-hover:bg-primary-blue group-hover:text-white transition-colors duration-300">
                    {step.id}
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 md:p-8 flex-1 shadow-sm border border-[rgba(226,232,240,0.8)] group-hover:-translate-y-1 group-hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] transition-all duration-300">
                  <h3 className="text-xl font-bold text-dark-navy mb-3">{step.title}</h3>
                  <p className="text-text-gray font-medium leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        
      </div>
    </section>
  );
}
