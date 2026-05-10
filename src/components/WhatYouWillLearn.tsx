import React from 'react';
import { Compass, Factory, FileCheck } from 'lucide-react';
import * as motion from 'motion/react-client';

const cards = [
  {
    icon: <Compass className="w-8 h-8 text-primary-blue" />,
    title: "How To Start Exporting",
    points: [
      "Export registration process",
      "Business setup guidance",
      "Product selection strategy",
      "International shipping basics",
    ]
  },
  {
    icon: <Factory className="w-8 h-8 text-primary-blue" />,
    title: "Manufacturing & Sourcing",
    points: [
      "Factory sourcing",
      "Vendor verification",
      "MOQ negotiation",
      "Quality control systems",
    ]
  },
  {
    icon: <FileCheck className="w-8 h-8 text-primary-blue" />,
    title: "Export Compliance",
    points: [
      "Documentation requirements",
      "International regulations",
      "Customs process",
      "Packaging requirements",
    ]
  }
];

export default function WhatYouWillLearn() {
  return (
    <section className="py-24 md:py-32 bg-background-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-[32px] md:text-[36px] font-extrabold text-dark-navy tracking-tight mb-6">
            What You Will Learn In The Free Export Consultation
          </h2>
          <p className="text-lg text-text-gray font-medium">
            Gain clarity on every step needed to successfully take your products from India to the global market.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05),0_8px_10px_-6px_rgba(0,0,0,0.05)] border border-[rgba(226,232,240,0.8)] hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-8">
                {card.icon}
              </div>
              <h3 className="text-[22px] font-bold text-dark-navy mb-6">
                {card.title}
              </h3>
              <ul className="space-y-4">
                {card.points.map((point, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="w-2 h-2 rounded-full bg-primary-blue mt-2 mr-3 shrink-0" />
                    <span className="text-text-gray font-medium text-base">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
