import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import * as motion from 'motion/react-client';

const faqs = [
  {
    q: "Who is this consultation for?",
    a: "This consultation is for business owners, Amazon FBA sellers, and B2B buyers looking to manufacture or source products from India and export them globally without dealing with compliance nightmares."
  },
  {
    q: "Is the consultation really free?",
    a: "Yes. The initial 30-minute strategy call is 100% free with no obligations. Our goal is to provide value and see if we are a good fit to work together long-term."
  },
  {
    q: "Do I need export experience?",
    a: "Not at all. We specialize in helping beginners navigate the complex world of export compliance, documentation, and factory sourcing from scratch."
  },
  {
    q: "How long is the consultation?",
    a: "We usually schedule 30-45 minutes. This gives us enough time to understand your goals, look at potential roadblocks, and outline a high-level roadmap."
  },
  {
    q: "What will I get after the consultation?",
    a: "You will leave with a clear step-by-step strategy on what licenses you need, how to find verified suppliers, and the best shipping methods for your specific product category."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-background-gray">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[36px] font-extrabold text-dark-navy tracking-tight mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${openIdx === idx ? 'border-primary-blue bg-blue-50/30' : 'border-gray-200 bg-white hover:border-gray-300'}`}
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-6 text-left flex justify-between items-center outline-none focus-visible:ring-2 focus-visible:ring-primary-blue focus-visible:ring-inset"
              >
                <span className="font-bold text-lg text-dark-navy pr-8">{faq.q}</span>
                <div className={`shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-primary-blue' : 'text-gray-400'}`}>
                  <ChevronDown size={24} />
                </div>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 text-text-gray font-medium leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
